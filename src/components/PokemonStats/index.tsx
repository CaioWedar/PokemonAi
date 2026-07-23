import { buildPokemonStatBars } from "@Services/pokemonStatsService";
import { PokemonApiStat } from "@Types/stats";
import { useMemo } from "react";
import { Text, View } from "react-native";

import styles from "./styles";

const STAT_LABELS: Record<string, string> = {
  hp: "HP",
  attack: "ATK",
  defense: "DEF",
  "special-attack": "SpA",
  "special-defense": "SpD",
  speed: "SPD",
};

type PokemonStatsProps = {
  apiStats: PokemonApiStat[];
};

const PokemonStats = ({ apiStats }: PokemonStatsProps) => {
  const { stats } = useMemo(() => buildPokemonStatBars(apiStats), [apiStats]);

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
          <View style={styles.track}>
            <View
              style={[
                styles.fill,
                {
                  width: `${stat.percentage}%`,
                  backgroundColor: stat.color,
                },
              ]}
            />
          </View>
          <Text style={styles.value}>{stat.baseStat}</Text>
        </View>
      ))}
    </View>
  );
};

export default PokemonStats;
