import { useRouter } from "expo-router";
import { useCallback, useMemo } from "react";
import { ScrollView } from "react-native";

import EvolutionNodeView from "@Screens/pokemonDetails/components/EvolutionNodeView";
import {
  EvolutionChainLink,
  EvolutionChainResponse,
  EvolutionNode,
} from "@Types/evolution";
import styles from "./styles";

const GEN1_MAX_ID = 151;

type EvolutionLineProps = {
  evolution: EvolutionChainResponse;
  currentPokemonId?: number;
};

function getSpeciesId(url: string): number {
  const match = url.match(/\/(\d+)\/?$/);
  return match ? Number(match[1]) : 0;
}

function toEvolutionNode(link: EvolutionChainLink): EvolutionNode | null {
  const id = getSpeciesId(link.species.url);

  if (id < 1 || id > GEN1_MAX_ID) {
    return null;
  }

  const evolvesTo = link.evolves_to
    .map(toEvolutionNode)
    .filter((node): node is EvolutionNode => node !== null);

  return {
    id,
    name: link.species.name,
    evolvesTo,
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
