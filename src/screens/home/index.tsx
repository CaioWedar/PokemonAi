import Button from "@Components/Button";
import CircularListItem, {
  CARD_HEIGHT,
  ITEM_SIZE,
} from "@Screens/home/components/CircularListItem";
import PokemonImageCard from "@Components/PokemonImageCard";
import { getGen5AnimatedSpriteUrl } from "@Constants/pokeApi";
import { useTabBarInset } from "@Hooks/useTabBarInset";
import type { PokedexPokemon } from "@Constants/pokemon";
import { useRecognizedPokemon } from "@Providers/recognizedPokemon";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  type LayoutChangeEvent,
  type ListRenderItem,
  View,
} from "react-native";
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from "react-native-reanimated";

import styles from "./styles";
import { useHomeTransition } from "./useHomeTransition";

const keyExtractor = (item: PokedexPokemon) => item.id;

function Home() {
  const { pokedexList } = useRecognizedPokemon();
  const tabBarInset = useTabBarInset();
  const listRef = useRef<Animated.FlatList<PokedexPokemon>>(null);
  const scrollY = useSharedValue(0);
  const listHeight = useSharedValue(0);
  const centerPaddingShared = useSharedValue(0);
  const [isCardSelected, setIsCardSelected] = useState<PokedexPokemon | null>(
    null,
  );
  const [centerPadding, setCenterPadding] = useState(0);
  const { animatedContentStyle, handleOpenDetails } =
    useHomeTransition(isCardSelected);
  const selectedPokemonImageUrl = isCardSelected
    ? getGen5AnimatedSpriteUrl(isCardSelected.pokeApiId)
    : "";

  useEffect(() => {
    if (pokedexList.length === 0) {
      return;
    }

    setIsCardSelected((current) => {
      if (current == null) {
        return pokedexList[0] ?? null;
      }

      return (
        pokedexList.find((pokemon) => pokemon.id === current.id) ??
        pokedexList[0] ??
        null
      );
    });
  }, [pokedexList]);

  const listContentStyle = useMemo(
    () => ({ paddingVertical: centerPadding }),
    [centerPadding],
  );

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const getItemLayout = useCallback(
    (_data: ArrayLike<PokedexPokemon> | null | undefined, index: number) => ({
      length: ITEM_SIZE,
      offset: ITEM_SIZE * index,
      index,
    }),
    [],
  );

  const handleListLayout = useCallback(
    (event: LayoutChangeEvent) => {
      const { height } = event.nativeEvent.layout;
      const padding = Math.max(0, (height - CARD_HEIGHT) / 2);
      listHeight.value = height;
      centerPaddingShared.value = padding;
      setCenterPadding(padding);
    },
    [centerPaddingShared, listHeight],
  );

  const handleCardPress = useCallback((item: PokedexPokemon) => {
    setIsCardSelected(item);
  }, []);

  const selectedId = isCardSelected?.id;

  const renderItem = useCallback<ListRenderItem<PokedexPokemon>>(
    ({ item, index }) => (
      <CircularListItem
        index={index}
        scrollY={scrollY}
        listHeight={listHeight}
        centerPadding={centerPaddingShared}
        item={item}
        isSelected={selectedId === item.id}
        onPress={handleCardPress}
      />
    ),
    [centerPaddingShared, handleCardPress, listHeight, scrollY, selectedId],
  );

  return (
    <View style={[styles.container, { paddingBottom: tabBarInset }]}>
      <Animated.View style={[styles.content, animatedContentStyle]}>
        <View style={styles.pokemonImageCardContainer}>
          <PokemonImageCard
            imageUrl={selectedPokemonImageUrl}
            isPokemonKnown={isCardSelected?.isPokemonKnown || false}
          />
          {isCardSelected?.isPokemonKnown ? (
            <Button title="Details" onPress={handleOpenDetails} />
          ) : null}
        </View>

        <Animated.FlatList
          ref={listRef}
          style={styles.list}
          data={pokedexList}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={listContentStyle}
          onLayout={handleListLayout}
          getItemLayout={getItemLayout}
          onScroll={scrollHandler}
          scrollEventThrottle={16}
          snapToInterval={ITEM_SIZE}
          decelerationRate="fast"
          disableIntervalMomentum
          showsVerticalScrollIndicator={false}
          removeClippedSubviews
          windowSize={7}
          maxToRenderPerBatch={8}
          initialNumToRender={12}
          updateCellsBatchingPeriod={50}
        />
      </Animated.View>
    </View>
  );
}

export default Home;
