import type { PokedexPokemon } from "@Constants/pokemon";
import { useMemo, useState } from "react";

export const HOME_FILTERS = ["All", "Discovered", "Unknown"] as const;
export type HomeFilter = (typeof HOME_FILTERS)[number];

function matchesFilter(pokemon: PokedexPokemon, filter: HomeFilter) {
  switch (filter) {
    case "Discovered":
      return pokemon.isDiscovered;
    case "Unknown":
      return !pokemon.isPokemonKnown;
    default:
      return true;
  }
}

function matchesQuery(pokemon: PokedexPokemon, query: string) {
  if (!query) return true;

  const number = query.replace(/^#/, "");
  if (/^\d+$/.test(number)) {
    return String(pokemon.pokeApiId).padStart(3, "0").includes(number);
  }

  // Locked Pokémon show "???", so their names don't match a search.
  return pokemon.isPokemonKnown && pokemon.name.toLowerCase().includes(query);
}

/** Search (name or number) and the All / Discovered / Unknown chips. */
export function useHomeFilters(pokedexList: PokedexPokemon[]) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<HomeFilter>("All");
  const normalizedQuery = query.trim().toLowerCase();

  const filteredList = useMemo(
    () =>
      pokedexList.filter(
        (pokemon) =>
          matchesFilter(pokemon, filter) &&
          matchesQuery(pokemon, normalizedQuery),
      ),
    [filter, normalizedQuery, pokedexList],
  );

  return { query, setQuery, filter, setFilter, filteredList };
}
