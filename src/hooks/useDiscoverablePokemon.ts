import { MODEL_RECOGNIZABLE_POKEMON_IDS } from "@Constants/pokemon";
import { useRecognizedPokemon } from "@Providers/recognizedPokemon";
import { useMemo } from "react";

export function useDiscoverablePokemon() {
  const { pokedexList } = useRecognizedPokemon();

  return useMemo(
    () =>
      pokedexList.filter((pokemon) =>
        MODEL_RECOGNIZABLE_POKEMON_IDS.has(pokemon.pokeApiId),
      ),
    [pokedexList],
  );
}
