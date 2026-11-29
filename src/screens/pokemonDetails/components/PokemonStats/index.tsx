import ProgressBar from "@Components/ProgressBar";
import { buildPokemonStatBars } from "@Utils/pokemonStats";
import { PokemonApiStat } from "@Types/stats";
import { useMemo } from "react";
import { Text, View } from "react-native";

import styles from "./styles";

const STAT_LABELS: Record<string, string> = {
  hp: "HP",
  attack: "ATK",
  defense: "DEF",
  "special-attack": "SPA",
  "special-defense": "SPD",
  speed: "SPE",
};

type PokemonStatsProps = {
  apiStats: PokemonApiStat[];
};

function PokemonStats({ apiStats }: PokemonStatsProps) {
  const { stats } = useMemo(() => buildPokemonStatBars(apiStats), [apiStats]);

  const total = stats.reduce((sum, stat) => sum + stat.baseStat, 0);

  if (stats.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      {stats.map((stat) => (
        <View key={stat.name} style={styles.row}>
          <Text style={styles.label}>
            {STAT_LABELS[stat.name] ?? stat.name}
          </Text>
          <ProgressBar
            progress={stat.percentage / 100}
            color={stat.color}
            style={styles.bar}
          />
          <Text style={styles.value}>{stat.baseStat}</Text>
        </View>
      ))}
      <View style={[styles.row, styles.totalRow]}>
        <Text style={styles.label}>TOT</Text>
        <View style={styles.bar} />
        <Text style={[styles.value, styles.totalValue]}>{total}</Text>
      </View>
    </View>
  );
}

export default PokemonStats;
