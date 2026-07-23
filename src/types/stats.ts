export type PokemonStatName =
  | "hp"
  | "attack"
  | "defense"
  | "special-attack"
  | "special-defense"
  | "speed";

export type PokemonApiStat = {
  base_stat: number;
  effort: number;
  stat: {
    name: PokemonStatName | string;
    url: string;
  };
};

export type PokemonStatBar = {
  name: string;
  baseStat: number;
  /** Largura da barra: min((baseStat / 200) * 100, 100). */
  percentage: number;
  color: string;
};

export type PokemonStatsResult = {
  stats: PokemonStatBar[];
};
