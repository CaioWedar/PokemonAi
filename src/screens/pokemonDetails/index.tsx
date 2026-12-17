import EmptyState from "@Components/EmptyState";
import MetricTile from "@Components/MetricTile";
import Panel from "@Components/Panel";
import PixelText from "@Components/PixelText";
import Skeleton from "@Components/Skeleton";
import TypeBadge from "@Components/TypeBadge";
import {
  getGen5AnimatedSpriteUrl,
  UNKNOWN_POKEMON_SPRITE_URL,
} from "@Constants/pokeApi";
import { POKEDEX_LIST } from "@Constants/pokemon";
import { usePokemonDetails } from "@Hooks/usePokemonDetails";
import { useRecognizedPokemon } from "@Providers/recognizedPokemon";
import { formatDate } from "@Utils/formatDate";
import DetailsHero from "@Screens/pokemonDetails/components/DetailsHero";
import EvolutionLine from "@Screens/pokemonDetails/components/EvolutionLine";
import PokemonStats from "@Screens/pokemonDetails/components/PokemonStats";
import theme, { getPokemonTypeColor, getTypeTextColor } from "@Style/theme";
import { useAudioPlayer } from "expo-audio";
import { useLocalSearchParams } from "expo-router";
import { useCallback, useMemo } from "react";
import { Text, View } from "react-native";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import styles from "./styles";
import { usePokemonDetailsTransition } from "./usePokemonDetailsTransition";

function DetailsSkeleton() {
  return (
    <View style={styles.skeletonBody}>
      <View style={styles.skeletonRow}>
        <Skeleton shape="line" width={88} height={26} />
        <Skeleton shape="line" width={88} height={26} />
      </View>
      <View style={styles.skeletonRow}>
        <Skeleton shape="block" width="31%" height={64} />
        <Skeleton shape="block" width="31%" height={64} />
        <Skeleton shape="block" width="31%" height={64} />
      </View>
      <Skeleton shape="block" height={96} />
      <Skeleton shape="block" height={200} />
    </View>
  );
}

function PokemonDetails() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ id?: string }>();
  const pokeApiId = useMemo(() => {
    const raw = Array.isArray(params.id) ? params.id[0] : params.id;
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
  }, [params.id]);

  const { pokedexList, getCapture } = useRecognizedPokemon();
  const entry = pokedexList.find((pokemon) => pokemon.pokeApiId === pokeApiId);
  const isLocked = entry != null && !entry.isPokemonKnown;
  const name =
    entry?.name ??
    POKEDEX_LIST.find((pokemon) => pokemon.pokeApiId === pokeApiId)?.name ??
    "";

  const { animatedContentStyle, handleReturnToHome } =
    usePokemonDetailsTransition();
  const { status, details, retry } = usePokemonDetails(pokeApiId, !isLocked);

  const cryPlayer = useAudioPlayer(details?.cryUrl ?? null);
  const handlePlayCry = useCallback(() => {
    cryPlayer.seekTo(0);
    cryPlayer.play();
  }, [cryPlayer]);

  const mainType = details?.types[0]?.name;
  const heroColor = isLocked
    ? theme.color.text.muted
    : (getPokemonTypeColor(mainType) ?? theme.color.surface.selected);
  const heroForeground =
    isLocked || mainType ? getTypeTextColor(mainType) : theme.color.ink;

  if (pokeApiId == null) {
    return (
      <View style={styles.centered}>
        <EmptyState
          title="Not found"
          body="This Pokémon isn't in the Pokédex."
          actionTitle="Go back"
          onAction={handleReturnToHome}
        />
      </View>
    );
  }

  const ability = details?.abilities.find((item) => !item.isHidden);
  const capturedAt = getCapture(pokeApiId)?.capturedAt;

  return (
    <View style={styles.container}>
      <Animated.ScrollView
        style={[styles.scroll, animatedContentStyle]}
        contentContainerStyle={{
          paddingBottom: insets.bottom + theme.space[8],
        }}
        showsVerticalScrollIndicator={false}
      >
        <DetailsHero
          pokeApiId={pokeApiId}
          name={isLocked ? "???" : name}
          genus={details?.genus}
          spriteUrl={
            isLocked
              ? UNKNOWN_POKEMON_SPRITE_URL
              : getGen5AnimatedSpriteUrl(pokeApiId)
          }
          isKnown={!isLocked}
          backgroundColor={heroColor}
          foregroundColor={heroForeground}
          onBack={handleReturnToHome}
          onPlayCry={details?.cryUrl ? handlePlayCry : undefined}
        />

        {isLocked ? (
          <EmptyState
            title="Locked entry"
            body="Find this Pokémon with the camera to unlock its entry."
          />
        ) : null}

        {status === "loading" ? <DetailsSkeleton /> : null}

        {status === "error" ? (
          <EmptyState
            title="Couldn't load"
            body="Couldn't load this Pokémon. Check your connection and try again."
            actionTitle="Try again"
            onAction={retry}
          />
        ) : null}

        {details ? (
          <View style={styles.body}>
            <View style={styles.typesRow}>
              {details.types.map((type) => (
                <TypeBadge key={type.id} type={type.name} />
              ))}
            </View>

            <View style={styles.metrics}>
              <MetricTile
                label="Height"
                value={`${details.heightMeters.toFixed(1)} m`}
              />
              <MetricTile
                label="Weight"
                value={`${details.weightKg.toFixed(1)} kg`}
              />
              <MetricTile label="Ability" value={ability?.name ?? "—"} />
            </View>

            {details.description ? (
              <Text style={styles.description}>{details.description}</Text>
            ) : null}

            {details.evolution ? (
              <Panel outlineColor={heroColor}>
                <PixelText variant="title">Evolution</PixelText>
                <EvolutionLine
                  evolution={details.evolution}
                  currentPokemonId={pokeApiId}
                  color={heroColor}
                />
              </Panel>
            ) : null}

            <Panel outlineColor={heroColor}>
              <PixelText variant="title">Base stats</PixelText>
              <PokemonStats apiStats={details.stats} />
            </Panel>

            {entry?.isDiscovered ? (
              <Panel outlineColor={heroColor} dashed>
                <PixelText variant="title">Your capture</PixelText>
                <Text style={styles.captureText}>
                  {capturedAt
                    ? `You discovered ${name} with the camera on ${formatDate(capturedAt)}.`
                    : `You discovered ${name} with the camera.`}
                </Text>
              </Panel>
            ) : null}
          </View>
        ) : null}
      </Animated.ScrollView>
    </View>
  );
}

export default PokemonDetails;
