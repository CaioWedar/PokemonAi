import type { PokedexPokemon } from "@Constants/pokemon";
import type { Capture } from "@Types/capture";
import { createContext, useContext } from "react";

export type RecognizedPokemonContextValue = {
  pokedexList: PokedexPokemon[];
  /** Camera captures, newest first. */
  captures: Capture[];
  isReady: boolean;
  markPokemonRecognized: (pokeApiId: number) => Promise<void>;
  isPokemonKnown: (pokeApiId: number) => boolean;
  getCapture: (pokeApiId: number) => Capture | undefined;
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
