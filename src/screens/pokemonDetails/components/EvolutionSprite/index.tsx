import { getGen5IconUrl } from "@Constants/pokeApi";
import { useRecognizedPokemon } from "@Providers/recognizedPokemon";
import theme from "@Style/theme";
import { Image } from "expo-image";
import { Pressable, Text, View } from "react-native";

import styles from "./styles";

type EvolutionSpriteProps = {
  id: number;
  name: string;
  isCurrent: boolean;
  onPress: (pokeApiId: number) => void;
  color: string;
};

function formatSpeciesName(name: string) {
  return name
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function EvolutionSprite({
  id,
  name,
  isCurrent,
  onPress,
  color,
}: EvolutionSpriteProps) {
  const { isPokemonKnown } = useRecognizedPokemon();
  const isKnown = isPokemonKnown(id);
  const label = isKnown ? formatSpeciesName(name) : "???";

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={isKnown ? label : "Unknown Pokémon"}
      accessibilityState={{ disabled: !isKnown || isCurrent }}
      disabled={!isKnown || isCurrent}
      onPress={() => onPress(id)}
      style={({ pressed }) => [styles.node, pressed && styles.pressed]}
    >
      <View style={styles.spriteFrame}>
        <Image
          source={{ uri: getGen5IconUrl(id) }}
          tintColor={isKnown ? undefined : theme.color.ink}
          style={[styles.sprite, !isKnown && styles.spriteUnknown]}
          contentFit="contain"
        />
      </View>
      <View
        style={[styles.underline, isCurrent && { backgroundColor: color }]}
      />
      <Text
        numberOfLines={1}
        style={[styles.label, isCurrent && styles.labelCurrent]}
      >
        {label}
      </Text>
    </Pressable>
  );
}
