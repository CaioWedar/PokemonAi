import Panel from "@Components/Panel";
import PixelText from "@Components/PixelText";
import ProgressBar from "@Components/ProgressBar";
import { getGen5IconUrl } from "@Constants/pokeApi";
import type { PokedexPokemon } from "@Constants/pokemon";
import theme from "@Style/theme";
import { Image } from "expo-image";
import { memo } from "react";
import { View } from "react-native";

import styles from "./styles";

type DiscoveryProgressProps = {
  /** The Pokémon the camera can recognize, in dex order. */
  discoverable: PokedexPokemon[];
};

/**
 * "DISCOVERED 2/5": how many of the model's Pokémon were found with the
 * camera. The total follows the model, so it grows when it learns new classes.
 */
function DiscoveryProgress({ discoverable }: DiscoveryProgressProps) {
  const total = discoverable.length;
  const found = discoverable.filter((pokemon) => pokemon.isDiscovered).length;

  return (
    <Panel style={styles.panel}>
      <View style={styles.titleRow}>
        <PixelText variant="title">Discovered</PixelText>
        <PixelText
          variant="number"
          color={theme.color.brand.red}
          accessibilityLabel={`${found} of ${total} discovered`}
        >
          {found}/{total}
        </PixelText>
      </View>
      <ProgressBar progress={total > 0 ? found / total : 0} size="sm" />
      <View style={styles.icons}>
        {discoverable.map((pokemon) => (
          <Image
            key={pokemon.id}
            source={{ uri: getGen5IconUrl(pokemon.pokeApiId) }}
            // Undiscovered ones show as an ink silhouette.
            tintColor={pokemon.isDiscovered ? undefined : theme.color.ink}
            style={[styles.icon, !pokemon.isDiscovered && styles.iconLocked]}
            contentFit="contain"
            accessibilityLabel={
              pokemon.isDiscovered ? pokemon.name : "Undiscovered Pokémon"
            }
          />
        ))}
      </View>
    </Panel>
  );
}

export default memo(DiscoveryProgress);
