import Button from "@Components/Button";
import PixelText from "@Components/PixelText";
import { getPokemonSpriteUrl } from "@Constants/pokeApi";
import { POKEDEX_LIST } from "@Constants/pokemon";
import theme from "@Style/theme";
import { Image } from "expo-image";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

import styles from "./styles";

// Classic partner Pokémon to pick as the trainer's avatar.
export const AVATAR_OPTIONS = [25, 1, 4, 7, 133, 39];
const MAX_NAME_LENGTH = 16;

type OnboardingProps = {
  onStart: (name: string, avatarId: number) => void;
};

/** First visit to the Trainer tab: pick a name and an avatar. */
export default function Onboarding({ onStart }: OnboardingProps) {
  const [name, setName] = useState("");
  const [avatarId, setAvatarId] = useState(AVATAR_OPTIONS[0]);
  const [isFocused, setIsFocused] = useState(false);
  const canStart = name.trim().length > 0;

  return (
    <View style={styles.container}>
      <View style={styles.intro}>
        <PixelText variant="display" style={styles.title}>
          Welcome, trainer
        </PixelText>
        <Text style={styles.body}>
          Create your trainer card to keep track of the Pokémon you discover
          with the camera.
        </Text>
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Your name</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Ash"
          placeholderTextColor={theme.color.text.muted}
          maxLength={MAX_NAME_LENGTH}
          autoCapitalize="words"
          autoCorrect={false}
          returnKeyType="done"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          accessibilityLabel="Your name"
          style={[styles.input, isFocused && styles.inputFocused]}
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Partner</Text>
        <View style={styles.avatars} accessibilityRole="radiogroup">
          {AVATAR_OPTIONS.map((id) => {
            const isSelected = id === avatarId;
            const pokemonName =
              POKEDEX_LIST.find((pokemon) => pokemon.pokeApiId === id)?.name ??
              "";

            return (
              <Pressable
                key={id}
                accessibilityRole="radio"
                accessibilityLabel={pokemonName}
                accessibilityState={{ checked: isSelected }}
                onPress={() => setAvatarId(id)}
                style={[
                  styles.avatarOption,
                  isSelected && styles.avatarSelected,
                ]}
              >
                <Image
                  source={{ uri: getPokemonSpriteUrl(id) }}
                  style={styles.avatarImage}
                  contentFit="contain"
                />
              </Pressable>
            );
          })}
        </View>
      </View>

      <Button
        title="Start"
        size="lg"
        disabled={!canStart}
        onPress={() => onStart(name, avatarId)}
      />
    </View>
  );
}
