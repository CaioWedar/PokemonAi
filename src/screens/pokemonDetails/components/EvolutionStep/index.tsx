import EvolutionArrow from "@Components/icons/EvolutionArrow";
import PixelText from "@Components/PixelText";
import { getItemSpriteUrl } from "@Constants/pokeApi";
import theme from "@Style/theme";
import type { EvolutionMethod } from "@Types/evolution";
import { Image } from "expo-image";
import { Text, View } from "react-native";

import styles from "./styles";

type EvolutionStepProps = {
  method: EvolutionMethod | null;
  direction?: "right" | "down";
};

function formatItemName(item: string) {
  return item
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function MethodLabel({ method }: { method: EvolutionMethod | null }) {
  switch (method?.kind) {
    case "level":
      return (
        <PixelText variant="number" color={theme.color.text.secondary}>
          Lv{method.level}
        </PixelText>
      );
    case "item":
      return (
        <Image
          source={{ uri: getItemSpriteUrl(method.item) }}
          style={styles.icon}
          contentFit="contain"
          accessibilityLabel={formatItemName(method.item)}
        />
      );
    case "trade":
      return <Text style={styles.caption}>Trade</Text>;
    case "friendship":
      return (
        <Text style={styles.heart} accessibilityLabel="Friendship">
          ♥
        </Text>
      );
    default:
      return null;
  }
}

/** Arrow between two stages with how the evolution happens on top of it. */
export default function EvolutionStep({
  method,
  direction = "right",
}: EvolutionStepProps) {
  return (
    <View
      style={[
        styles.container,
        direction === "right" ? styles.right : styles.down,
      ]}
    >
      <View style={styles.label}>
        <MethodLabel method={method} />
      </View>
      <View style={direction === "down" ? styles.rotateDown : undefined}>
        <EvolutionArrow />
      </View>
    </View>
  );
}
