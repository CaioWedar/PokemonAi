import { ReactNode } from "react";
import { Pressable, StyleProp, Text, ViewStyle } from "react-native";

import styles from "./styles";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "md" | "lg";

type ButtonProps = {
  title: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  icon?: ReactNode;
  style?: StyleProp<ViewStyle>;
};

const VARIANT_STYLES = {
  primary: [styles.primary, styles.primaryPressed, styles.textPrimary],
  secondary: [styles.secondary, styles.secondaryPressed, styles.textSecondary],
  ghost: [styles.ghost, styles.ghostPressed, styles.textSecondary],
} as const;

export default function Button({
  title,
  onPress,
  variant = "primary",
  size = "md",
  disabled = false,
  icon,
  style,
}: ButtonProps) {
  const [container, pressed, text] = VARIANT_STYLES[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed: isPressed }) => [
        styles.base,
        size === "lg" ? styles.sizeLg : styles.sizeMd,
        container,
        isPressed && pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {icon}
      <Text style={[styles.text, text]}>{title}</Text>
    </Pressable>
  );
}
