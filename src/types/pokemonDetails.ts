import type { EvolutionChainResponse } from "@Types/evolution";
import type { PokemonTypeBadge } from "@Types/pokemonType";
import type { PokemonApiStat } from "@Types/stats";

export type PokemonAbility = {
  name: string;
  isHidden: boolean;
};

export type PokemonDetails = {
  pokeApiId: number;
  genus: string;
  description: string;
  types: PokemonTypeBadge[];
  heightMeters: number;
  weightKg: number;
  abilities: PokemonAbility[];
  stats: PokemonApiStat[];
  evolution: EvolutionChainResponse | null;
  cryUrl: string | null;
};
