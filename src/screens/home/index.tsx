import Button from "@Components/Button";
import Chip from "@Components/Chip";
import EmptyState from "@Components/EmptyState";
import PixelText from "@Components/PixelText";
import PokemonImageCard from "@Components/PokemonImageCard";
import SearchInput from "@Components/SearchInput";
import { getGen5AnimatedSpriteUrl } from "@Constants/pokeApi";
import {
  MODEL_RECOGNIZABLE_POKEMON_IDS,
  type PokedexPokemon,
} from "@Constants/pokemon";
import { useHeaderInset } from "@Hooks/useHeaderInset";
import { useTabBarInset } from "@Hooks/useTabBarInset";
import { useRecognizedPokemon } from "@Providers/recognizedPokemon";
import CircularListItem, {
  CARD_HEIGHT,
  ITEM_SIZE,
} from "@Screens/home/components/CircularListItem";
import DiscoveryProgress from "@Screens/home/components/DiscoveryProgress";
import theme from "@Style/theme";
import { formatDexNumber } from "@Utils/formatDexNumber";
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
import { HOME_FILTERS, useHomeFilters } from "./useHomeFilters";
import { useHomeTransition } from "./useHomeTransition";

const keyExtractor = (item: PokedexPokemon) => item.id;

function Home() {
  const { pokedexList } = useRecognizedPokemon();
  const headerInset = useHeaderInset();
  const tabBarInset = useTabBarInset();
  const { query, setQuery, filter, setFilter, filteredList } =
    useHomeFilters(pokedexList);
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

  const discoverable = useMemo(
    () =>
      pokedexList.filter((pokemon) =>
        MODEL_RECOGNIZABLE_POKEMON_IDS.has(pokemon.pokeApiId),
      ),
    [pokedexList],
  );

  // Keep the selection inside the visible list (search/filter can remove it).
  useEffect(() => {
    setIsCardSelected((current) => {
      if (filteredList.length === 0) {
        return null;
      }

      return (
        filteredList.find((pokemon) => pokemon.id === current?.id) ??
        filteredList[0] ??
        null
      );
    });
  }, [filteredList]);

  // A new search or filter starts the list from the top.
  useEffect(() => {
    listRef.current?.scrollToOffset({ offset: 0, animated: false });
    scrollY.value = 0;
  }, [filter, query, scrollY]);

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
  const isSelectedKnown = isCardSelected?.isPokemonKnown ?? false;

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
    <View
      style={[
        styles.container,
        {
          paddingTop: headerInset + theme.space[2],
          paddingBottom: tabBarInset,
        },
      ]}
    >
      <Animated.View style={[styles.content, animatedContentStyle]}>
        <View style={styles.top}>
          <DiscoveryProgress discoverable={discoverable} />
          <SearchInput value={query} onChangeText={setQuery} />
          <View style={styles.chips}>
            {HOME_FILTERS.map((item) => (
              <Chip
                key={item}
                label={item}
                selected={filter === item}
                onPress={() => setFilter(item)}
              />
            ))}
          </View>
        </View>

        {filteredList.length === 0 ? (
          <EmptyState
            style={styles.empty}
            title="No Pokémon"
            body={
              filter === "Discovered" && !query
                ? "Use the camera to discover your first Pokémon."
                : "Nothing matches this search."
            }
          />
        ) : (
          <View style={styles.browser}>
            <View style={styles.selected}>
              <PokemonImageCard
                imageUrl={
                  isCardSelected
                    ? getGen5AnimatedSpriteUrl(isCardSelected.pokeApiId)
                    : ""
                }
                isPokemonKnown={isSelectedKnown}
              />
              {isCardSelected ? (
                <>
                  <PixelText
                    variant="number"
                    color={theme.color.text.muted}
                    style={styles.selectedNumber}
                  >
                    {formatDexNumber(isCardSelected.pokeApiId)}
                  </PixelText>
                  <PixelText
                    variant="title"
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    style={styles.selectedName}
                  >
                    {isSelectedKnown ? isCardSelected.name : "???"}
                  </PixelText>
                </>
              ) : null}
              {isSelectedKnown ? (
                <Button
                  title="View details"
                  onPress={handleOpenDetails}
                  style={styles.detailsButton}
                />
              ) : null}
            </View>

            <Animated.FlatList
              ref={listRef}
              style={styles.list}
              data={filteredList}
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
              keyboardShouldPersistTaps="handled"
              keyboardDismissMode="on-drag"
              removeClippedSubviews
              windowSize={7}
              maxToRenderPerBatch={8}
              initialNumToRender={12}
              updateCellsBatchingPeriod={50}
            />
          </View>
        )}
      </Animated.View>
    </View>
  );
}

export default Home;
