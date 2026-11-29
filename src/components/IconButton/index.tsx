import { ReactNode } from "react";
import { Pressable, StyleProp, ViewStyle } from "react-native";

import styles from "./styles";

type IconButtonProps = {
  /** A 24 px icon. */
  children: ReactNode;
  accessibilityLabel: string;
  onPress?: () => void;
  /** `filled` puts the icon on a translucent dark circle (for use over the camera). */
  variant?: "plain" | "filled";
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export default function IconButton({
  children,
  accessibilityLabel,
  onPress,
  variant = "plain",
  disabled = false,
  style,
}: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      hitSlop={4}
      style={({ pressed }) => [
        styles.base,
        variant === "filled" && styles.filled,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {children}
    </Pressable>
  );
}
