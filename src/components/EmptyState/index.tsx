import Button from "@Components/Button";
import PixelText from "@Components/PixelText";
import { ReactNode } from "react";
import { StyleProp, Text, View, ViewStyle } from "react-native";

import styles from "./styles";

type EmptyStateProps = {
  title: string;
  body?: string;
  /** 96 px illustration (silhouette, Pokéball…). */
  illustration?: ReactNode;
  actionTitle?: string;
  onAction?: () => void;
  style?: StyleProp<ViewStyle>;
};

export default function EmptyState({
  title,
  body,
  illustration,
  actionTitle,
  onAction,
  style,
}: EmptyStateProps) {
  return (
    <View style={[styles.container, style]}>
      {illustration ? (
        <View style={styles.illustration}>{illustration}</View>
      ) : null}
      <PixelText variant="title" style={styles.title}>
        {title}
      </PixelText>
      {body ? <Text style={styles.body}>{body}</Text> : null}
      {actionTitle && onAction ? (
        <Button title={actionTitle} onPress={onAction} />
      ) : null}
    </View>
  );
}
