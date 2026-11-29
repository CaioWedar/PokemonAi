import EmptyState from "@Components/EmptyState";
import MetricTile from "@Components/MetricTile";
import PixelText from "@Components/PixelText";
import {
  MODEL_RECOGNIZABLE_POKEMON_IDS,
  POKEDEX_LIST,
} from "@Constants/pokemon";
import { useFavoriteType } from "@Hooks/useFavoriteType";
import { useHeaderInset } from "@Hooks/useHeaderInset";
import { useTabBarInset } from "@Hooks/useTabBarInset";
import { usePokeballTransition } from "@Providers/pokeballTransition";
import { useRecognizedPokemon } from "@Providers/recognizedPokemon";
import { useTrainer } from "@Providers/trainer";
import CaptureRow from "@Screens/trainer/components/CaptureRow";
import Onboarding from "@Screens/trainer/components/Onboarding";
import TrainerCard from "@Screens/trainer/components/TrainerCard";
import theme from "@Style/theme";
import type { TrainerProfile } from "@Types/trainer";
import { useRouter } from "expo-router";
import { useCallback } from "react";
import { ScrollView, View } from "react-native";

import styles from "./styles";

/**
 * The name/partner onboarding is parked until the profile flow is refined.
 * While off, the tab shows a demo trainer card with the real captures.
 * Flip to true to bring the onboarding back (component and storage are kept).
 */
const IS_ONBOARDING_ENABLED = false;

const DEMO_TRAINER: TrainerProfile = {
  name: "Trainer",
  avatarId: 25,
  trainerId: "00025",
  startedAt: new Date().toISOString(),
};

function getPokemonName(pokeApiId: number) {
  return (
    POKEDEX_LIST.find((pokemon) => pokemon.pokeApiId === pokeApiId)?.name ?? ""
  );
}

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export default function Trainer() {
  const router = useRouter();
  const headerInset = useHeaderInset();
  const tabBarInset = useTabBarInset();
  const { trainer, isReady, createTrainer } = useTrainer();
  const { captures } = useRecognizedPokemon();
  const { isTransitioning, startPokedexTransition } = usePokeballTransition();
  const favoriteType = useFavoriteType(captures);

  const handleOpenCapture = useCallback(
    (pokeApiId: number) => {
      if (isTransitioning) return;

      startPokedexTransition(() => {
        router.push({
          pathname: "/details",
          params: { id: String(pokeApiId) },
        });
      });
    },
    [isTransitioning, router, startPokedexTransition],
  );

  if (!isReady) {
    return null;
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: headerInset + theme.space[3],
          paddingBottom: tabBarInset + theme.space[6],
        },
      ]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {IS_ONBOARDING_ENABLED && trainer == null ? (
        <Onboarding onStart={createTrainer} />
      ) : (
        <>
          <TrainerCard trainer={trainer ?? DEMO_TRAINER} />

          <View style={styles.metrics}>
            <MetricTile
              label="Discovered"
              value={`${captures.length}/${MODEL_RECOGNIZABLE_POKEMON_IDS.size}`}
            />
            <MetricTile
              label="Favorite type"
              value={favoriteType ? capitalize(favoriteType) : "—"}
            />
          </View>

          <View style={styles.section}>
            <PixelText variant="title">Recent captures</PixelText>
            {captures.length === 0 ? (
              <EmptyState
                style={styles.emptyCaptures}
                title="No captures yet"
                body="Point the camera at a Pokémon to add it to your Pokédex."
                actionTitle="Open camera"
                onAction={() => router.push("/recognition")}
              />
            ) : (
              captures.map((capture) => (
                <CaptureRow
                  key={capture.pokeApiId}
                  pokeApiId={capture.pokeApiId}
                  name={getPokemonName(capture.pokeApiId)}
                  capturedAt={capture.capturedAt}
                  onPress={handleOpenCapture}
                />
              ))
            )}
          </View>
        </>
      )}
    </ScrollView>
  );
}
