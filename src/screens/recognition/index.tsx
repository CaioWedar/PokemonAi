import { BackArrow } from "@Components/icons";
import { RECOGNITION_FADE_OUT_DURATION } from "@Constants/animation";
import { MODEL_LABEL_TO_POKEAPI_ID } from "@Constants/pokemon";
import { usePokemonRecognition } from "@Hooks/usePokemonRecognition";
import { useRecognizedPokemon } from "@Providers/recognizedPokemon";
import { DISPLAY_THRESHOLD } from "@Services/recognition/recognitionService";
import theme from "@Style/theme";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  ActivityIndicator,
  Linking,
  Pressable,
  Text,
  View,
} from "react-native";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Camera } from "react-native-vision-camera";

import styles from "./styles";

/**
 * How many inferences in a row must agree on the same Pokémon before it is
 * unlocked. With INFERENCE_INTERVAL_MS = 350 this is roughly one second.
 */
const REQUIRED_CONSECUTIVE_DETECTIONS = 3;

export default function Recognition() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { markPokemonRecognized } = useRecognizedPokemon();
  const hasNavigatedRef = useRef(false);
  const streakRef = useRef<{ label: string; count: number } | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(true);
  const fadeOpacity = useSharedValue(0);
  const {
    canRequestPermission,
    debugInfo,
    detections,
    device,
    frameOutput,
    hasPermission,
    modelInfo,
    plugin,
    requestPermission,
    statusText,
  } = usePokemonRecognition();

  const fadeStyle = useAnimatedStyle(() => ({
    opacity: fadeOpacity.value,
  }));

  const handleClose = useCallback(() => {
    if (hasNavigatedRef.current) {
      return;
    }

    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace("/");
  }, [router]);

  useEffect(() => {
    if (hasNavigatedRef.current) {
      return;
    }

    const bestDetection =
      detections.length > 0
        ? detections.reduce((best, current) =>
            current.confidence > best.confidence ? current : best,
          )
        : null;

    if (bestDetection == null || bestDetection.confidence < DISPLAY_THRESHOLD) {
      streakRef.current = null;
      return;
    }

    const pokeApiId = MODEL_LABEL_TO_POKEAPI_ID[bestDetection.label];

    if (pokeApiId == null) {
      streakRef.current = null;
      return;
    }

    const streak = streakRef.current;
    const count = streak?.label === bestDetection.label ? streak.count + 1 : 1;
    streakRef.current = { label: bestDetection.label, count };

    if (count < REQUIRED_CONSECUTIVE_DETECTIONS) {
      return;
    }

    hasNavigatedRef.current = true;
    setIsCameraActive(false);

    const goToDetails = () => {
      router.replace({
        pathname: "/details",
        params: { id: String(pokeApiId) },
      });
    };

    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    void (async () => {
      await markPokemonRecognized(pokeApiId);

      fadeOpacity.set(
        withTiming(
          1,
          { duration: RECOGNITION_FADE_OUT_DURATION },
          (finished) => {
            if (finished) {
              runOnJS(goToDetails)();
            }
          },
        ),
      );
    })();
  }, [detections, fadeOpacity, markPokemonRecognized, router]);

  const closeButton = (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Close camera"
      hitSlop={8}
      onPress={handleClose}
      style={[styles.closeButton, { top: insets.top + theme.space[1] }]}
    >
      <BackArrow color={theme.color.text.inverse} />
    </Pressable>
  );

  const withCloseButton = (content: ReactNode) => (
    <View style={styles.container}>
      {content}
      {closeButton}
    </View>
  );

  if (!hasPermission) {
    return withCloseButton(
      <View style={styles.centered}>
        <Text style={styles.errorText}>Camera blocked</Text>
        <Text style={styles.message}>
          Pokédex needs camera access to identify Pokémon.
        </Text>
        <Pressable
          style={styles.button}
          onPress={() =>
            canRequestPermission ? requestPermission() : Linking.openSettings()
          }
        >
          <Text style={styles.buttonText}>
            {canRequestPermission ? "Allow camera" : "Open settings"}
          </Text>
        </Pressable>
      </View>,
    );
  }

  if (device == null) {
    return withCloseButton(
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={theme.color.brand.red} />
        <Text style={styles.message}>Starting camera...</Text>
      </View>,
    );
  }

  if (plugin.state === "loading") {
    return withCloseButton(
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={theme.color.brand.red} />
        <Text style={styles.message}>Loading model...</Text>
      </View>,
    );
  }

  if (plugin.state === "error") {
    return withCloseButton(
      <View style={styles.centered}>
        <Text style={styles.errorText}>Failed to load TFLite model.</Text>
        {__DEV__ ? (
          <Text style={styles.message}>{String(plugin.error)}</Text>
        ) : null}
      </View>,
    );
  }

  return withCloseButton(
    <>
      <Camera
        style={styles.camera}
        device={device}
        outputs={[frameOutput]}
        constraints={[{ fps: 15 }]}
        isActive={isCameraActive}
      />

      <View style={styles.overlayFill} pointerEvents="none">
        {detections.map((det, index) => (
          <View
            key={`${det.label}-${index}`}
            style={[
              styles.detectionBox,
              {
                left: `${det.x * 100}%`,
                top: `${det.y * 100}%`,
                width: `${det.width * 100}%`,
                height: `${det.height * 100}%`,
              },
            ]}
          >
            <View style={styles.detectionLabelWrap}>
              <Text style={styles.detectionLabel}>
                {det.label} {(det.confidence * 100).toFixed(0)}%
              </Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.overlay} pointerEvents="none">
        <View
          style={[
            styles.card,
            detections.length > 0 ? styles.cardDetected : styles.cardSearching,
          ]}
        >
          <Text style={styles.cardTitle}>Pokédex AI</Text>
          <Text style={styles.cardPokemon}>{statusText}</Text>
          {detections.length > 0 && (
            <Text style={styles.cardConfidence}>
              {detections.map((d) => d.label).join(", ")}
            </Text>
          )}
          {__DEV__ && debugInfo.length > 0 && (
            <Text style={styles.cardDebug}>{debugInfo}</Text>
          )}
          {__DEV__ && modelInfo.length > 0 && (
            <Text style={styles.cardDebug}>{modelInfo}</Text>
          )}
        </View>
      </View>

      <Animated.View
        pointerEvents="none"
        style={[styles.fadeOverlay, fadeStyle]}
      />
    </>,
  );
}
