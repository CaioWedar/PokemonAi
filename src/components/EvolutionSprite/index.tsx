import { getGen5IconUrl } from "@Constants/pokeApi";
import { Image } from "expo-image";
import { Pressable } from "react-native";
import styles from "./styles";

function EvolutionSprite({
  id,
  name,
  isCurrent,
  onPress,
}: {
  id: number;
  name: string;
  isCurrent: boolean;
  onPress: (pokeApiId: number) => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={name}
      onPress={() => onPress(id)}
      style={styles.spriteButton}
    >
      <Image
        source={{ uri: getGen5IconUrl(id) }}
        style={[
          styles.sprite,
          isCurrent ? styles.spriteCurrent : styles.spriteDimmed,
        ]}
        contentFit="contain"
      />
    </Pressable>
  );
}

export default EvolutionSprite;
