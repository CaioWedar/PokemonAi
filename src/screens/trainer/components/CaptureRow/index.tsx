import PixelText from "@Components/PixelText";
import { getGen5IconUrl } from "@Constants/pokeApi";
import theme from "@Style/theme";
import { formatDate } from "@Utils/formatDate";
import { formatDexNumber } from "@Utils/formatDexNumber";
import { Image } from "expo-image";
import { Pressable, Text, View } from "react-native";

import styles from "./styles";

type CaptureRowProps = {
  pokeApiId: number;
  name: string;
  capturedAt: string | null;
  onPress: (pokeApiId: number) => void;
};

export default function CaptureRow({
  pokeApiId,
  name,
  capturedAt,
  onPress,
}: CaptureRowProps) {
  const dateLabel = capturedAt
    ? `Discovered ${formatDate(capturedAt)}`
    : "Discovered before the trainer card";

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name}, ${dateLabel}`}
      onPress={() => onPress(pokeApiId)}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Image
        source={{ uri: getGen5IconUrl(pokeApiId) }}
        style={styles.icon}
        contentFit="contain"
      />
      <View style={styles.texts}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.date}>{dateLabel}</Text>
      </View>
      <PixelText variant="number" color={theme.color.text.muted}>
        {formatDexNumber(pokeApiId)}
      </PixelText>
    </Pressable>
  );
}
