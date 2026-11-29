import EvolutionNodeView from "@Screens/pokemonDetails/components/EvolutionNodeView";
import {
  EvolutionApiDetail,
  EvolutionChainLink,
  EvolutionChainResponse,
  EvolutionMethod,
  EvolutionNode,
} from "@Types/evolution";
import { useRouter } from "expo-router";
import { useCallback, useMemo } from "react";
import { ScrollView } from "react-native";

import styles from "./styles";

// The app covers the first generation only.
const GEN1_MAX_ID = 151;

type EvolutionLineProps = {
  evolution: EvolutionChainResponse;
  currentPokemonId?: number;
};

function getSpeciesId(url: string): number {
  const match = url.match(/\/(\d+)\/?$/);
  return match ? Number(match[1]) : 0;
}

function toMethod(detail?: EvolutionApiDetail): EvolutionMethod | null {
  if (!detail) return null;
  if (detail.item) return { kind: "item", item: detail.item.name };
  if (detail.trigger.name === "trade") return { kind: "trade" };
  if (detail.min_level) return { kind: "level", level: detail.min_level };
  if (detail.min_happiness) return { kind: "friendship" };
  return { kind: "other" };
}

function toEvolutionNode(link: EvolutionChainLink): EvolutionNode | null {
  const id = getSpeciesId(link.species.url);

  if (id < 1 || id > GEN1_MAX_ID) {
    return null;
  }

  return {
    id,
    name: link.species.name,
    method: toMethod(link.evolution_details[0]),
    evolvesTo: link.evolves_to
      .map(toEvolutionNode)
      .filter((node): node is EvolutionNode => node !== null),
  };
}

function EvolutionLine({ evolution, currentPokemonId }: EvolutionLineProps) {
  const router = useRouter();

  const root = useMemo(
    () => toEvolutionNode(evolution.chain),
    [evolution.chain],
  );

  const handlePokemonPress = useCallback(
    (pokeApiId: number) => {
      if (pokeApiId === currentPokemonId) {
        return;
      }

      router.setParams({ id: String(pokeApiId) });
    },
    [currentPokemonId, router],
  );

  if (!root) {
    return null;
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      <EvolutionNodeView
        node={root}
        currentPokemonId={currentPokemonId}
        onPokemonPress={handlePokemonPress}
      />
    </ScrollView>
  );
}

export default EvolutionLine;
