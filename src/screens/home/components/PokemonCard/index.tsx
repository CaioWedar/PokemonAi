import PokeballMark from "@Components/icons/PokeballMark";
import PixelText from "@Components/PixelText";
import { getGen5IconUrl, UNKNOWN_POKEMON_SPRITE_URL } from "@Constants/pokeApi";
import theme from "@Style/theme";
import { formatDexNumber } from "@Utils/formatDexNumber";
import { Image } from "expo-image";
import { memo } from "react";
import { Pressable, Text, View } from "react-native";

import styles from "./styles";

type PokemonCardProps = {
  pokeApiId: number;
  pokemonName: string;
  isPokemonKnown: boolean;
  isDiscovered: boolean;
  isCardSelected: boolean;
  onClick: () => void;
};

function PokemonCard({
  pokeApiId,
  pokemonName,
  isPokemonKnown,
  isDiscovered,
  isCardSelected,
  onClick,
}: PokemonCardProps) {
  const iconUrl = isPokemonKnown
    ? getGen5IconUrl(pokeApiId)
    : UNKNOWN_POKEMON_SPRITE_URL;
  const displayName = isPokemonKnown ? pokemonName : "???";

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${formatDexNumber(pokeApiId)} ${displayName}${
        isDiscovered ? ", discovered" : ""
      }`}
      accessibilityState={{ selected: isCardSelected }}
      style={[styles.container, isCardSelected && styles.selectedCard]}
      onPress={onClick}
    >
      <Image
        source={{ uri: iconUrl }}
        style={[styles.icon, !isPokemonKnown && styles.iconUnknown]}
        contentFit="contain"
        recyclingKey={String(pokeApiId)}
      />
      <View style={styles.texts}>
        <PixelText variant="number" color={theme.color.text.muted}>
          {formatDexNumber(pokeApiId)}
        </PixelText>
        <Text
          numberOfLines={1}
          style={[styles.name, !isPokemonKnown && styles.nameUnknown]}
        >
          {displayName}
        </Text>
      </View>
      {isDiscovered ? <PokeballMark /> : null}
    </Pressable>
  );
}

export default memo(PokemonCard);
