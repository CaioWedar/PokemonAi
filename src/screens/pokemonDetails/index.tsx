import DescriptionBox from "@Screens/pokemonDetails/components/DescriptionBox";
import EvolutionLine from "@Screens/pokemonDetails/components/EvolutionLine";
import PokemonImageCard from "@Components/PokemonImageCard";
import PokemonStats from "@Screens/pokemonDetails/components/PokemonStats";
import {
  getGen5AnimatedSpriteUrl,
  getPokemonApiUrl,
  getPokemonSpeciesApiUrl,
  getTypeBadgeUrl,
} from "@Constants/pokeApi";
import theme, { getPokemonTypeColor } from "@Style/theme";
import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { useRecognizedPokemon } from "@Providers/recognizedPokemon";
import { Text, View } from "react-native";
import Animated from "react-native-reanimated";

import { EvolutionChainResponse } from "@Types/evolution";
import { PokemonApiTypeSlot, PokemonTypeBadge } from "@Types/pokemonType";
import { PokemonApiStat } from "@Types/stats";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import styles from "./styles";
import { usePokemonDetailsTransition } from "./usePokemonDetailsTransition";

function parseTypeIdFromUrl(url: string): number | null {
  const match = url.match(/\/type\/(\d+)\/?$/);
  if (!match) {
    return null;
  }

  const id = Number(match[1]);
  return Number.isFinite(id) && id > 0 ? id : null;
}

function mapPokemonTypes(apiTypes: PokemonApiTypeSlot[]): PokemonTypeBadge[] {
  return [...apiTypes]
    .sort((a, b) => a.slot - b.slot)
    .flatMap((item) => {
      const id = parseTypeIdFromUrl(item.type.url);
      if (!id) {
        return [];
      }

      return [{ id, name: item.type.name }];
    });
}

function PokemonDetails() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ id?: string }>();
  const pokeApiId = useMemo(() => {
    const raw = Array.isArray(params.id) ? params.id[0] : params.id;
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
  }, [params.id]);

  const { isPokemonKnown } = useRecognizedPokemon();
  const isLocked = pokeApiId != null && !isPokemonKnown(pokeApiId);

  const { animatedContentStyle } = usePokemonDetailsTransition();
  const [evolution, setEvolution] = useState<EvolutionChainResponse | null>(
    null,
  );
  const [description, setDescription] = useState("");
  const [apiStats, setApiStats] = useState<PokemonApiStat[]>([]);
  const [types, setTypes] = useState<PokemonTypeBadge[]>([]);

  const pokemonImageUrl = pokeApiId ? getGen5AnimatedSpriteUrl(pokeApiId) : "";

  const accentColor =
    getPokemonTypeColor(types[0]?.name) ?? theme.colors.border.primary;

  const hasDescription = Boolean(description);
  const hasEvolution = Boolean(evolution && pokeApiId);
  const hasStats = apiStats.length > 0;
  const hasInfoPanel = hasDescription || hasEvolution || hasStats;

  const scrollContentStyle = useMemo(
    () => [
      styles.scrollContent,
      { paddingBottom: Math.max(insets.bottom, theme.spacing.xxxl) },
    ],
    [insets.bottom],
  );

  useEffect(() => {
    if (!pokeApiId || isLocked) {
      setEvolution(null);
      setDescription("");
      setApiStats([]);
      setTypes([]);
      return;
    }

    let cancelled = false;

    async function loadDetails() {
      try {
        const [speciesResponse, pokemonResponse] = await Promise.all([
          fetch(getPokemonSpeciesApiUrl(pokeApiId!)),
          fetch(getPokemonApiUrl(pokeApiId!)),
        ]);
        const species = await speciesResponse.json();
        const pokemon = await pokemonResponse.json();

        if (cancelled) {
          return;
        }

        const englishEntries = (species.flavor_text_entries ?? []).filter(
          (entry: { language: { name: string }; flavor_text: string }) =>
            entry.language.name === "en",
        );
        const latestEntry = englishEntries[englishEntries.length - 1];
        setDescription(
          latestEntry?.flavor_text?.replace(/[\f\n\r]+/g, " ").trim() ?? "",
        );
        setApiStats((pokemon.stats ?? []) as PokemonApiStat[]);
        setTypes(
          mapPokemonTypes((pokemon.types ?? []) as PokemonApiTypeSlot[]),
        );

        const evolutionResponse = await fetch(species.evolution_chain.url);
        const evolutionData =
          (await evolutionResponse.json()) as EvolutionChainResponse;

        if (!cancelled) {
          setEvolution(evolutionData);
        }
      } catch (error) {
        console.error("Failed to load Pokémon details:", error);
        if (!cancelled) {
          setEvolution(null);
          setDescription("");
          setApiStats([]);
          setTypes([]);
        }
      }
    }

    loadDetails();

    return () => {
      cancelled = true;
    };
  }, [isLocked, pokeApiId]);

  if (isLocked) {
    return (
      <View style={styles.container}>
        <Animated.View style={[styles.lockedContent, animatedContentStyle]}>
          <PokemonImageCard
            imageUrl=""
            isPokemonKnown={false}
            customSize={styles.pokemonSprite}
          />
          <Text style={styles.lockedTitle}>???</Text>
          <Text style={styles.lockedMessage}>
            Find this Pokémon with the camera to unlock its entry.
          </Text>
        </Animated.View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Animated.ScrollView
        style={[styles.scroll, animatedContentStyle]}
        contentContainerStyle={scrollContentStyle}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {pokeApiId ? (
          <PokemonImageCard
            imageUrl={pokemonImageUrl}
            isPokemonKnown
            customSize={styles.pokemonSprite}
          />
        ) : null}
        {types.length > 0 ? (
          <View style={styles.typesRow}>
            {types.map((type) => (
              <Image
                key={type.id}
                source={{ uri: getTypeBadgeUrl(type.id) }}
                style={styles.typeBadge}
                contentFit="contain"
                accessibilityLabel={type.name}
              />
            ))}
          </View>
        ) : null}
        {hasInfoPanel ? (
          <View style={[styles.infoPanel, { borderColor: accentColor }]}>
            {hasDescription ? (
              <DescriptionBox description={description} />
            ) : null}
            {hasDescription && hasEvolution ? (
              <View
                style={[styles.separator, { backgroundColor: accentColor }]}
              />
            ) : null}
            {hasEvolution && pokeApiId ? (
              <EvolutionLine
                evolution={evolution!}
                currentPokemonId={pokeApiId}
              />
            ) : null}
            {(hasDescription || hasEvolution) && hasStats ? (
              <View
                style={[styles.separator, { backgroundColor: accentColor }]}
              />
            ) : null}
            {hasStats ? <PokemonStats apiStats={apiStats} /> : null}
          </View>
        ) : null}
      </Animated.ScrollView>
    </View>
  );
}

export default PokemonDetails;
