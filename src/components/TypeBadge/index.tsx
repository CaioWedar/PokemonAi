import theme, { getPokemonTypeColor, getTypeTextColor } from "@Style/theme";
import { StyleProp, Text, View, ViewStyle } from "react-native";

import styles from "./styles";

type TypeBadgeProps = {
  /** PokeAPI type name, e.g. "ghost". */
  type: string;
  size?: "sm" | "md";
  style?: StyleProp<ViewStyle>;
};

export default function TypeBadge({
  type,
  size = "md",
  style,
}: TypeBadgeProps) {
  const backgroundColor = getPokemonTypeColor(type) ?? theme.color.text.muted;
  const color = getTypeTextColor(type);

  return (
    <View
      accessibilityLabel={`Type ${type}`}
      style={[
        styles.base,
        size === "md" && styles.md,
        { backgroundColor },
        style,
      ]}
    >
      <Text style={[size === "md" ? styles.text : styles.textSm, { color }]}>
        {type}
      </Text>
    </View>
  );
}
