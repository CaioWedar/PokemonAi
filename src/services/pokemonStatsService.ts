import theme from "@Style/theme";
import {
  PokemonApiStat,
  PokemonStatBar,
  PokemonStatsResult,
} from "@Types/stats";

export const MAX_BASE_STAT = 150;

export function getStatBarColor(baseStat: number): string {
  const { statBar } = theme.colors;

  if (baseStat < 50) return statBar.veryLow;
  if (baseStat < 90) return statBar.belowAverage;
  if (baseStat < 120) return statBar.good;
  if (baseStat < 150) return statBar.excellent;
  return statBar.legendary;
}

export function buildPokemonStatBars(
  apiStats: PokemonApiStat[],
): PokemonStatsResult {
  const stats: PokemonStatBar[] = apiStats.map((item) => {
    const baseStat = item.base_stat;
    const rawPercentage = (baseStat / MAX_BASE_STAT) * 100;

    return {
      name: item.stat.name,
      baseStat,
      percentage: Number(Math.min(rawPercentage, 100).toFixed(2)),
      color: getStatBarColor(baseStat),
    };
  });

  return { stats };
}
