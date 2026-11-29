import { fetchPokemonDetails } from "@Services/api/pokemonDetails";
import type { PokemonDetails } from "@Types/pokemonDetails";
import { useCallback, useEffect, useState } from "react";

type DetailsState =
  | { status: "idle" | "loading" | "error"; details: null }
  | { status: "ready"; details: PokemonDetails };

/**
 * Loads a Pokémon's details from the PokeAPI (cached per session).
 * Pass `enabled: false` for locked Pokémon so nothing is fetched.
 */
export function usePokemonDetails(pokeApiId: number | null, enabled = true) {
  const [state, setState] = useState<DetailsState>({
    status: "idle",
    details: null,
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (pokeApiId == null || !enabled) {
      setState({ status: "idle", details: null });
      return;
    }

    let cancelled = false;
    setState({ status: "loading", details: null });

    fetchPokemonDetails(pokeApiId)
      .then((details) => {
        if (!cancelled) setState({ status: "ready", details });
      })
      .catch((error: unknown) => {
        console.warn("Failed to load Pokémon details:", error);
        if (!cancelled) setState({ status: "error", details: null });
      });

    return () => {
      cancelled = true;
    };
  }, [attempt, enabled, pokeApiId]);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  return { ...state, retry };
}
