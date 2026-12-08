import Button from "@Components/Button";
import PixelText from "@Components/PixelText";
import PokemonImageCard from "@Components/PokemonImageCard";
import ProgressBar from "@Components/ProgressBar";
import TypeBadge from "@Components/TypeBadge";
import { getGen5AnimatedSpriteUrl } from "@Constants/pokeApi";
import { POKEDEX_LIST } from "@Constants/pokemon";
import { useDiscoverablePokemon } from "@Hooks/useDiscoverablePokemon";
import { usePokemonDetails } from "@Hooks/usePokemonDetails";
import { useRecognizedPokemon } from "@Providers/recognizedPokemon";
import theme, { getPokemonTypeColor, getTypeTextColor } from "@Style/theme";
import { formatDate } from "@Utils/formatDate";
import { formatDexNumber } from "@Utils/formatDexNumber";
import { Redirect, useLocalSearchParams, useRouter } from "expo-router";
import { Text, View } from "react-native";
import Animated, { FadeInDown, ZoomIn } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import styles from "./styles";

export default function Captured() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ id?: string; new?: string }>();
  const pokeApiId = Number(params.id) || null;
  const isNew = params.new === "1";

  const { getCapture } = useRecognizedPokemon();
  const discoverable = useDiscoverablePokemon();
  const { details } = usePokemonDetails(pokeApiId);

  if (pokeApiId == null) {
    return <Redirect href="/" />;
  }

  const name =
    POKEDEX_LIST.find((pokemon) => pokemon.pokeApiId === pokeApiId)?.name ?? "";
  const mainType = details?.types[0]?.name;
  const heroColor = getPokemonTypeColor(mainType) ?? theme.color.ink;
  const heroForeground = mainType
    ? getTypeTextColor(mainType)
    : theme.color.text.inverse;
  const found = discoverable.filter((pokemon) => pokemon.isDiscovered).length;
  const total = discoverable.length;
  const capturedAt = getCapture(pokeApiId)?.capturedAt;

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.hero,
          {
            backgroundColor: heroColor,
            paddingTop: insets.top + theme.space[6],
          },
        ]}
      >
        <PixelText variant="display" color={heroForeground}>
          Captured!
        </PixelText>
        <Animated.View entering={ZoomIn.delay(150).springify()}>
          <PokemonImageCard
            imageUrl={getGen5AnimatedSpriteUrl(pokeApiId)}
            isPokemonKnown
            customSize={styles.sprite}
          />
        </Animated.View>
        <PixelText
          variant="number"
          color={heroForeground}
          style={styles.number}
        >
          {formatDexNumber(pokeApiId)}
        </PixelText>
        <PixelText variant="display" color={heroForeground}>
          {name}
        </PixelText>
        {details?.genus ? (
          <Text style={[styles.genus, { color: heroForeground }]}>
            {details.genus}
          </Text>
        ) : null}
      </View>

      <Animated.View entering={FadeInDown.delay(300)} style={styles.body}>
        <View style={styles.types}>
          {details?.types.map((type) => (
            <TypeBadge key={type.name} type={type.name} />
          ))}
        </View>

        <View style={styles.entry}>
          <View style={styles.entryRow}>
            <PixelText
              variant="number"
              color={isNew ? theme.color.brand.red : theme.color.text.muted}
            >
              {isNew ? "New entry" : "Already registered"}
            </PixelText>
            <PixelText variant="number">
              {found}/{total}
            </PixelText>
          </View>
          <ProgressBar progress={total > 0 ? found / total : 0} />
          {capturedAt ? (
            <Text style={styles.entryDate}>
              Discovered {formatDate(capturedAt)}
            </Text>
          ) : null}
        </View>
      </Animated.View>

      <View
        style={[
          styles.actions,
          { paddingBottom: insets.bottom + theme.space[4] },
        ]}
      >
        <Button
          title="View details"
          size="lg"
          onPress={() =>
            router.replace({
              pathname: "/details",
              params: { id: String(pokeApiId) },
            })
          }
        />
        <Button
          title="Keep scanning"
          variant="secondary"
          size="lg"
          onPress={() => router.replace("/recognition")}
        />
      </View>
    </View>
  );
}
