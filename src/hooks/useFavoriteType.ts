import { fetchPokemonDetails } from "@Services/api/pokemonDetails";
import type { Capture } from "@Types/capture";
import { useEffect, useState } from "react";

export function useFavoriteType(captures: Capture[]) {
  const [favoriteType, setFavoriteType] = useState<string | null>(null);
  const idsKey = captures.map((capture) => capture.pokeApiId).join(",");

  useEffect(() => {
    if (!idsKey) return;
    const ids = idsKey.split(",").map(Number);

    let cancelled = false;

    Promise.allSettled(ids.map((id) => fetchPokemonDetails(id))).then(
      (results) => {
        const counts = new Map<string, number>();
        for (const result of results) {
          if (result.status !== "fulfilled") continue;
          for (const type of result.value.types) {
            counts.set(type.name, (counts.get(type.name) ?? 0) + 1);
          }
        }

        let best: string | null = null;
        for (const [type, count] of counts) {
          if (best == null || count > (counts.get(best) ?? 0)) best = type;
        }

        if (!cancelled) setFavoriteType(best);
      },
    );

    return () => {
      cancelled = true;
    };
  }, [idsKey]);

  return idsKey ? favoriteType : null;
}
