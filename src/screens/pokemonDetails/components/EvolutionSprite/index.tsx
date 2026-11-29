import { getGen5IconUrl } from "@Constants/pokeApi";
import { useRecognizedPokemon } from "@Providers/recognizedPokemon";
import theme from "@Style/theme";
import { Image } from "expo-image";
import { Pressable, Text, View } from "react-native";

import styles from "./styles";

type EvolutionSpriteProps = {
  id: number;
  /** PokeAPI species name, e.g. "mr-mime". */
  name: string;
  isCurrent: boolean;
  onPress: (pokeApiId: number) => void;
};

function formatSpeciesName(name: string) {
  return name
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/** One stage of the evolution line: icon (silhouette when locked) + name. */
export default function EvolutionSprite({
  id,
  name,
  isCurrent,
  onPress,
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
          // Locked Pokémon show as an ink silhouette.
          tintColor={isKnown ? undefined : theme.color.ink}
          style={[styles.sprite, !isKnown && styles.spriteUnknown]}
          contentFit="contain"
        />
      </View>
      <View style={[styles.underline, isCurrent && styles.underlineCurrent]} />
      <Text
        numberOfLines={1}
        style={[styles.label, isCurrent && styles.labelCurrent]}
      >
        {label}
      </Text>
    </Pressable>
  );
}
