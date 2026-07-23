import { UNKNOWN_POKEMON_SPRITE_URL } from "@Constants/pokeApi";
import { Image } from "expo-image";
import { View } from "react-native";
import styles from "./styles";

interface PokemonImageCardProps {
  imageUrl: string;
  isPokemonKnown: boolean;
  customSize?: object;
}

const PokemonImageCard = ({
  imageUrl,
  isPokemonKnown,
  customSize,
}: PokemonImageCardProps) => {
  return (
    <View style={[styles.container, customSize]}>
      <Image
        source={{
          uri: isPokemonKnown ? imageUrl : UNKNOWN_POKEMON_SPRITE_URL,
        }}
        style={styles.image}
        contentFit="contain"
      />
    </View>
  );
};

export default PokemonImageCard;
