import PixelText from "@Components/PixelText";
import { StyleProp, Text, View, ViewStyle } from "react-native";

import styles from "./styles";

type MetricTileProps = {
  label: string;
  value: string;
  style?: StyleProp<ViewStyle>;
};

export default function MetricTile({ label, value, style }: MetricTileProps) {
  return (
    <View style={[styles.base, style]}>
      <Text style={styles.label}>{label}</Text>
      <PixelText variant="number">{value}</PixelText>
    </View>
  );
}
