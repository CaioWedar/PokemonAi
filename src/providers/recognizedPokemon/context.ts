import type { PokedexPokemon } from "@Constants/pokemon";
import { createContext, useContext } from "react";

export type RecognizedPokemonContextValue = {
  pokedexList: PokedexPokemon[];
  isReady: boolean;
  markPokemonRecognized: (pokeApiId: number) => Promise<void>;
  isPokemonKnown: (pokeApiId: number) => boolean;
};

export const RecognizedPokemonContext =
  createContext<RecognizedPokemonContextValue | null>(null);

export function useRecognizedPokemon() {
  const context = useContext(RecognizedPokemonContext);

  if (!context) {
    throw new Error(
      "useRecognizedPokemon must be used within RecognizedPokemonProvider",
    );
  }

  return context;
}
