import { getGen5IconUrl, UNKNOWN_POKEMON_SPRITE_URL } from "@Constants/pokeApi";
import { Image } from "expo-image";
import { memo } from "react";
import { Text, TouchableOpacity } from "react-native";
import styles from "./styles";

interface PokemonCardProps {
  pokeApiId: number;
  pokemonName: string;
  isPokemonKnown: boolean;
  isCardSelected: boolean;
  onClick: () => void;
}

const PekemonsCard = ({
  pokeApiId,
  pokemonName,
  isPokemonKnown,
  isCardSelected,
  onClick,
}: PokemonCardProps) => {
  const iconUrl = isPokemonKnown
    ? getGen5IconUrl(pokeApiId)
    : UNKNOWN_POKEMON_SPRITE_URL;

  return (
    <TouchableOpacity
      style={[styles.container, isCardSelected ? styles.selectedCard : null]}
      onPress={onClick}
    >
      <Image
        source={{ uri: iconUrl }}
        style={[styles.icon, !isPokemonKnown && styles.iconUnknown]}
        contentFit="contain"
        recyclingKey={String(pokeApiId)}
      />
      <Text
        style={[
          styles.text,
          isPokemonKnown ? styles.textFound : styles.textNotFound,
        ]}
      >
        {isPokemonKnown ? pokemonName : "???"}
      </Text>
    </TouchableOpacity>
  );
};

export default memo(PekemonsCard);
