import { fetchPokemonDetails } from "@Services/api/pokemonDetails";
import type { PokemonDetails } from "@Types/pokemonDetails";
import { useCallback, useEffect, useState } from "react";

type DetailsState =
  | { status: "idle" | "loading" | "error"; details: null }
  | { status: "ready"; details: PokemonDetails };

type FetchResult = { key: string; details: PokemonDetails | null };

export function usePokemonDetails(pokeApiId: number | null, enabled = true) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<FetchResult | null>(null);
  const requestKey = `${pokeApiId}:${attempt}`;

  useEffect(() => {
    if (pokeApiId == null || !enabled) return;

    let cancelled = false;

    fetchPokemonDetails(pokeApiId)
      .then((details) => {
        if (!cancelled) setResult({ key: requestKey, details });
      })
      .catch((error: unknown) => {
        console.warn("Failed to load Pokémon details:", error);
        if (!cancelled) setResult({ key: requestKey, details: null });
      });

    return () => {
      cancelled = true;
    };
  }, [enabled, pokeApiId, requestKey]);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  let state: DetailsState;
  if (pokeApiId == null || !enabled) {
    state = { status: "idle", details: null };
  } else if (result?.key !== requestKey) {
    state = { status: "loading", details: null };
  } else if (result.details == null) {
    state = { status: "error", details: null };
  } else {
    state = { status: "ready", details: result.details };
  }

  return { ...state, retry };
}
