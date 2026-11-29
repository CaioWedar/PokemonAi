import PixelText from "@Components/PixelText";
import { getPokemonSpriteUrl } from "@Constants/pokeApi";
import theme from "@Style/theme";
import type { TrainerProfile } from "@Types/trainer";
import { formatDate } from "@Utils/formatDate";
import { Image } from "expo-image";
import { Text, View } from "react-native";

import styles from "./styles";

type TrainerCardProps = {
  trainer: TrainerProfile;
};

/** The games' trainer card: red strip, avatar, name, ID and start date. */
export default function TrainerCard({ trainer }: TrainerCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.strip}>
        <PixelText variant="title" color={theme.color.text.inverse}>
          Trainer card
        </PixelText>
      </View>
      <View style={styles.body}>
        <View style={styles.avatar}>
          <Image
            source={{ uri: getPokemonSpriteUrl(trainer.avatarId) }}
            style={styles.avatarImage}
            contentFit="contain"
          />
        </View>
        <View style={styles.info}>
          <Text numberOfLines={1} style={styles.name}>
            {trainer.name}
          </Text>
          <PixelText variant="number" color={theme.color.text.secondary}>
            ID No. {trainer.trainerId}
          </PixelText>
          <Text style={styles.since}>
            Since {formatDate(trainer.startedAt)}
          </Text>
        </View>
      </View>
    </View>
  );
}
