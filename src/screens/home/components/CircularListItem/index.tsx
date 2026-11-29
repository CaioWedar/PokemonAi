import PokemonCard from "@Screens/home/components/PokemonCard";
import type { PokedexPokemon } from "@Constants/pokemon";
import theme from "@Style/theme";
import { memo } from "react";
import Animated, {
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";

import styles from "./styles";

export const CARD_HEIGHT = 50;
export const ITEM_GAP = theme.space[3];
export const ITEM_SIZE = CARD_HEIGHT + ITEM_GAP;

type CircularListItemProps = {
  index: number;
  scrollY: SharedValue<number>;
  listHeight: SharedValue<number>;
  centerPadding: SharedValue<number>;
  item: PokedexPokemon;
  isSelected: boolean;
  onPress: (item: PokedexPokemon) => void;
};

function CircularListItem({
  index,
  scrollY,
  listHeight,
  centerPadding,
  item,
  isSelected,
  onPress,
}: CircularListItemProps) {
  const animatedStyle = useAnimatedStyle(() => {
    const height = listHeight.value;
    if (height <= 0) {
      return {
        transform: [{ translateX: 0 }, { scale: 1 }],
      };
    }

    const edgeProgress =
      (centerPadding.value +
        index * ITEM_SIZE -
        scrollY.value +
        CARD_HEIGHT / 2) /
      height;

    if (edgeProgress > 0.28 && edgeProgress < 0.72) {
      return {
        transform: [{ translateX: 0 }, { scale: 1 }],
      };
    }

    const translateX = interpolate(
      edgeProgress,
      [0, 0.28, 0.72, 1],
      [40, 0, 0, 40],
      Extrapolation.CLAMP,
    );

    const scale = interpolate(
      edgeProgress,
      [0, 0.28, 0.72, 1],
      [0.78, 1, 1, 0.78],
      Extrapolation.CLAMP,
    );

    return {
      transform: [{ translateX }, { scale }],
    };
  });

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <PokemonCard
        pokeApiId={item.pokeApiId}
        pokemonName={item.name}
        isPokemonKnown={item.isPokemonKnown}
        isDiscovered={item.isDiscovered}
        isCardSelected={isSelected}
        onClick={() => onPress(item)}
      />
    </Animated.View>
  );
}

export default memo(CircularListItem);
