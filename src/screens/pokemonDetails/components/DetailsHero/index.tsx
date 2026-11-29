import IconButton from "@Components/IconButton";
import { BackArrow } from "@Components/icons";
import SpeakerIcon from "@Components/icons/SpeakerIcon";
import PixelText from "@Components/PixelText";
import PokemonImageCard from "@Components/PokemonImageCard";
import { formatDexNumber } from "@Utils/formatDexNumber";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import styles from "./styles";

type DetailsHeroProps = {
  pokeApiId: number;
  name: string;
  genus?: string;
  spriteUrl: string;
  isKnown: boolean;
  /** Main type color; the whole top area is filled with it. */
  backgroundColor: string;
  /** `text/inverse` or `ink`, depending on how light the type color is. */
  foregroundColor: string;
  onBack: () => void;
  /** Omit to hide the sound button. */
  onPlayCry?: () => void;
};

/** Top of the Details screen: back, cry, sprite, number, name and genus. */
export default function DetailsHero({
  pokeApiId,
  name,
  genus,
  spriteUrl,
  isKnown,
  backgroundColor,
  foregroundColor,
  onBack,
  onPlayCry,
}: DetailsHeroProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[styles.container, { backgroundColor, paddingTop: insets.top }]}
    >
      <View style={styles.toolbar}>
        <IconButton accessibilityLabel="Go back" onPress={onBack}>
          <BackArrow width={24} height={24} color={foregroundColor} />
        </IconButton>
        {onPlayCry ? (
          <IconButton
            accessibilityLabel={`Play ${name}'s cry`}
            onPress={onPlayCry}
          >
            <SpeakerIcon color={foregroundColor} />
          </IconButton>
        ) : (
          <View style={styles.toolbarSpacer} />
        )}
      </View>
      <PokemonImageCard
        imageUrl={spriteUrl}
        isPokemonKnown={isKnown}
        customSize={styles.sprite}
      />
      <PixelText variant="number" color={foregroundColor} style={styles.number}>
        {formatDexNumber(pokeApiId)}
      </PixelText>
      <PixelText
        variant="display"
        color={foregroundColor}
        numberOfLines={1}
        adjustsFontSizeToFit
        style={styles.name}
      >
        {name}
      </PixelText>
      {genus ? (
        <Text style={[styles.genus, { color: foregroundColor }]}>{genus}</Text>
      ) : null}
    </View>
  );
}
