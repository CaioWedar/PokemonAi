import { RECOGNITION_FADE_OUT_DURATION } from "@Constants/animation";
import { MODEL_LABEL_TO_POKEAPI_ID } from "@Constants/pokemon";
import { usePokemonRecognition } from "@Hooks/usePokemonRecognition";
import { useRecognizedPokemon } from "@Providers/recognizedPokemon";
import { DISPLAY_THRESHOLD } from "@Services/recognitionService";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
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
import { Camera } from "react-native-vision-camera";

import styles from "./styles";

export default function Recognition() {
  const router = useRouter();
  const { markPokemonRecognized } = useRecognizedPokemon();
  const hasNavigatedRef = useRef(false);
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

  useEffect(() => {
    if (hasNavigatedRef.current || detections.length === 0) {
      return;
    }

    const bestDetection = detections.reduce((best, current) =>
      current.confidence > best.confidence ? current : best,
    );

    if (bestDetection.confidence < DISPLAY_THRESHOLD) {
      return;
    }

    const pokeApiId = MODEL_LABEL_TO_POKEAPI_ID[bestDetection.label];

    if (pokeApiId == null) {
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

    void (async () => {
      await markPokemonRecognized(pokeApiId);

      fadeOpacity.value = withTiming(
        1,
        { duration: RECOGNITION_FADE_OUT_DURATION },
        (finished) => {
          if (finished) {
            runOnJS(goToDetails)();
          }
        },
      );
    })();
  }, [detections, fadeOpacity, markPokemonRecognized, router]);

  if (!hasPermission) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Câmera bloqueada</Text>
        <Text style={styles.message}>
          A Pokédex precisa de acesso à câmera para identificar Pokémons.
        </Text>
        <Pressable
          style={styles.button}
          onPress={() =>
            canRequestPermission ? requestPermission() : Linking.openSettings()
          }
        >
          <Text style={styles.buttonText}>
            {canRequestPermission ? "Permitir câmera" : "Abrir configurações"}
          </Text>
        </Pressable>
      </View>
    );
  }

  if (device == null) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#E63F3F" />
        <Text style={styles.message}>Iniciando câmera...</Text>
      </View>
    );
  }

  if (plugin.state === "loading") {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#E63F3F" />
        <Text style={styles.message}>Carregando modelo...</Text>
      </View>
    );
  }

  if (plugin.state === "error") {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Erro ao carregar modelo TFLite.</Text>
        <Text style={styles.message}>{String(plugin.error)}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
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

      <View style={styles.overlay}>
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
          {debugInfo.length > 0 && (
            <Text style={styles.cardDebug}>{debugInfo}</Text>
          )}
          {modelInfo.length > 0 && (
            <Text style={styles.cardDebug}>{modelInfo}</Text>
          )}
        </View>
      </View>

      <Animated.View
        pointerEvents="none"
        style={[styles.fadeOverlay, fadeStyle]}
      />
    </View>
  );
}
