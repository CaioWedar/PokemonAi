import theme from "@Style/theme";
import { useEffect } from "react";
import { StyleProp, View, ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import styles from "./styles";

type ProgressBarProps = {
  progress: number;
  size?: "sm" | "md";
  color?: string;
  animated?: boolean;
  style?: StyleProp<ViewStyle>;
};

export default function ProgressBar({
  progress,
  size = "md",
  color = theme.color.brand.red,
  animated = true,
  style,
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(1, progress));
  const fill = useSharedValue(animated ? 0 : clamped);

  useEffect(() => {
    fill.value = animated
      ? withTiming(clamped, { duration: theme.motion.slow })
      : clamped;
  }, [animated, clamped, fill]);

  const fillStyle = useAnimatedStyle(() => ({
    width: `${fill.value * 100}%`,
  }));

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
      style={[styles.track, styles[size], style]}
    >
      <Animated.View
        style={[styles.fill, { backgroundColor: color }, fillStyle]}
      />
    </View>
  );
}
