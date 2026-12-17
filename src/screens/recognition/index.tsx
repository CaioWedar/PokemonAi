import Button from "@Components/Button";
import DiscoveryProgress from "@Components/DiscoveryProgress";
import IconButton from "@Components/IconButton";
import { CloseIcon } from "@Components/icons";
import PixelText from "@Components/PixelText";
import { MODEL_LABEL_TO_POKEAPI_ID, POKEDEX_LIST } from "@Constants/pokemon";
import { useDiscoverablePokemon } from "@Hooks/useDiscoverablePokemon";
import { usePokemonRecognition } from "@Hooks/usePokemonRecognition";
import { useRecognizedPokemon } from "@Providers/recognizedPokemon";
import ScannerRings, {
  type ScannerPhase,
} from "@Screens/recognition/components/ScannerRings";
import { LOCK_STREAK } from "@Services/recognition/recognitionService";
import theme from "@Style/theme";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import { type ReactNode, useCallback, useState } from "react";
import { Linking, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Camera } from "react-native-vision-camera";

import styles from "./styles";

type Caught = {
  pokeApiId: number;
  name: string;
  isNew: boolean;
};

export default function Recognition() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { markPokemonRecognized, getCapture } = useRecognizedPokemon();
  const discoverable = useDiscoverablePokemon();
  const [caught, setCaught] = useState<Caught | null>(null);

  const handleLocked = useCallback(
    (label: string) => {
      const pokeApiId = MODEL_LABEL_TO_POKEAPI_ID[label];
      if (pokeApiId == null) return;

      const name =
        POKEDEX_LIST.find((pokemon) => pokemon.pokeApiId === pokeApiId)?.name ??
        label;
      setCaught({ pokeApiId, name, isNew: getCapture(pokeApiId) == null });
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      void markPokemonRecognized(pokeApiId);
    },
    [getCapture, markPokemonRecognized],
  );

  const {
    canRequestPermission,
    device,
    frameOutput,
    hasPermission,
    lock,
    plugin,
    requestPermission,
  } = usePokemonRecognition({ onLocked: handleLocked });

  const handleClose = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace("/");
  }, [router]);

  const handleCaught = useCallback(() => {
    if (caught == null) return;
    router.replace({
      pathname: "/captured",
      params: { id: String(caught.pokeApiId), new: caught.isNew ? "1" : "0" },
    });
  }, [caught, router]);

  const topBar = (
    <View style={[styles.topBar, { paddingTop: insets.top + theme.space[2] }]}>
      <IconButton
        variant="filled"
        accessibilityLabel="Close camera"
        onPress={handleClose}
      >
        <CloseIcon color={theme.color.text.inverse} />
      </IconButton>
      <PixelText variant="title" color={theme.color.text.inverse}>
        Scan
      </PixelText>
      <View style={styles.topBarSpacer} />
    </View>
  );

  if (!hasPermission) {
    return (
      <View style={styles.container}>
        <View style={styles.centered}>
          <PixelText variant="title" color={theme.color.text.inverse}>
            Camera blocked
          </PixelText>
          <Text style={styles.message}>
            Pokédex needs camera access to identify Pokémon.
          </Text>
          <Button
            title={canRequestPermission ? "Allow camera" : "Open settings"}
            onPress={() =>
              canRequestPermission
                ? requestPermission()
                : Linking.openSettings()
            }
          />
        </View>
        {topBar}
      </View>
    );
  }

  if (plugin.state === "error") {
    return (
      <View style={styles.container}>
        <View style={styles.centered}>
          <PixelText variant="title" color={theme.color.text.inverse}>
            Scanner unavailable
          </PixelText>
          <Text style={styles.message}>
            {__DEV__
              ? String(plugin.error)
              : "The recognition model failed to load."}
          </Text>
        </View>
        {topBar}
      </View>
    );
  }

  const isReady = device != null && plugin.state === "loaded";
  const phase: ScannerPhase = caught
    ? "caught"
    : lock && isReady
      ? "locking"
      : "searching";

  let hint: string | null = "Point the camera at a Pokémon";
  if (device == null) hint = "Starting camera…";
  else if (plugin.state === "loading") hint = "Loading model…";
  else if (phase !== "searching") hint = null;

  let sheet: ReactNode = <DiscoveryProgress discoverable={discoverable} />;
  if (phase === "locking" && lock) {
    sheet = (
      <>
        <PixelText variant="title">Hold steady</PixelText>
        <Text style={styles.sheetBody}>Locking on {lock.label}…</Text>
      </>
    );
  } else if (phase === "caught" && caught) {
    sheet = (
      <>
        <PixelText variant="title">Gotcha!</PixelText>
        <Text style={styles.sheetBody}>
          {caught.isNew
            ? `${caught.name} was registered`
            : `${caught.name} is already in your Pokédex`}
        </Text>
      </>
    );
  }

  return (
    <View style={styles.container}>
      {device != null ? (
        <Camera
          style={styles.camera}
          device={device}
          outputs={[frameOutput]}
          constraints={[{ fps: 15 }]}
          isActive={caught == null}
        />
      ) : null}

      {topBar}

      <View style={styles.stage}>
        <View style={styles.labelSlot}>
          {phase === "locking" && lock ? (
            <View style={styles.label}>
              <PixelText variant="number" color={theme.color.text.inverse}>
                {lock.label}
              </PixelText>
              <Text style={styles.labelConfidence}>
                {Math.round(lock.confidence * 100)}%
              </Text>
            </View>
          ) : null}
        </View>
        <ScannerRings
          phase={phase}
          progress={lock ? lock.count / LOCK_STREAK : 0}
          onCaught={handleCaught}
        />
        <View style={styles.hintSlot}>
          {hint ? <Text style={styles.hint}>{hint}</Text> : null}
        </View>
      </View>

      <View
        style={[
          styles.sheet,
          { paddingBottom: insets.bottom + theme.space[4] },
        ]}
      >
        {sheet}
      </View>
    </View>
  );
}
