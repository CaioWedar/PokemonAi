import { getGen5IconUrl, UNKNOWN_POKEMON_SPRITE_URL } from "@Constants/pokeApi";
import { useRecognizedPokemon } from "@Providers/recognizedPokemon";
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
  const { isPokemonKnown } = useRecognizedPokemon();
  const isKnown = isPokemonKnown(id);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={isKnown ? name : "Unknown Pokémon"}
      accessibilityState={{ disabled: !isKnown }}
      disabled={!isKnown}
      onPress={() => onPress(id)}
      style={styles.spriteButton}
    >
      <Image
        source={{
          uri: isKnown ? getGen5IconUrl(id) : UNKNOWN_POKEMON_SPRITE_URL,
        }}
        style={[
          styles.sprite,
          isCurrent ? styles.spriteCurrent : styles.spriteDimmed,
          !isKnown && styles.spriteUnknown,
        ]}
        contentFit="contain"
      />
    </Pressable>
  );
}

export default EvolutionSprite;
