import theme from "@Style/theme";
import { useEffect } from "react";
import { DimensionValue, StyleProp, ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

import styles from "./styles";

type SkeletonProps = {
  shape?: "block" | "line" | "circle";
  width?: DimensionValue;
  height?: DimensionValue;
  style?: StyleProp<ViewStyle>;
};

const LINE_HEIGHT = 14;

export default function Skeleton({
  shape = "block",
  width = "100%",
  height,
  style,
}: SkeletonProps) {
  const opacity = useSharedValue(1);

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(0.5, { duration: theme.motion.slow }),
      -1,
      true,
    );
  }, [opacity]);

  const pulse = useAnimatedStyle(() => ({ opacity: opacity.value }));
  const resolvedHeight = height ?? (shape === "line" ? LINE_HEIGHT : width);

  return (
    <Animated.View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        styles.base,
        styles[shape],
        { width, height: resolvedHeight },
        pulse,
        style,
      ]}
    />
  );
}
