import theme from "@Style/theme";
import { ReactNode } from "react";
import { StyleProp, View, ViewStyle } from "react-native";

import styles from "./styles";

type PanelProps = {
  children: ReactNode;
  /** Outline color: `ink` by default, or a Pokémon type color. */
  outlineColor?: string;
  dashed?: boolean;
  style?: StyleProp<ViewStyle>;
};

export default function Panel({
  children,
  outlineColor = theme.color.ink,
  dashed = false,
  style,
}: PanelProps) {
  return (
    <View
      style={[
        styles.base,
        dashed && styles.dashed,
        { borderColor: outlineColor },
        style,
      ]}
    >
      {children}
    </View>
  );
}
