import theme from "@Style/theme";
import { Pressable, StyleProp, ViewStyle } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";

import styles, { SCAN_BUTTON_SIZE } from "./styles";

type ScanButtonProps = {
  onPress?: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

const INK = theme.color.ink;
const STROKE = theme.border.width.thick;
const CENTER = SCAN_BUTTON_SIZE / 2;
const RADIUS = CENTER - STROKE / 2;

/** 64 px Pokéball that opens the camera. Sits in the middle of the TabBar. */
export default function ScanButton({
  onPress,
  disabled = false,
  style,
}: ScanButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Scan a Pokémon"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      hitSlop={6}
      style={({ pressed }) => [
        styles.base,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {({ pressed }) => (
        <Svg
          width={SCAN_BUTTON_SIZE}
          height={SCAN_BUTTON_SIZE}
          viewBox={`0 0 ${SCAN_BUTTON_SIZE} ${SCAN_BUTTON_SIZE}`}
        >
          {/* Bottom half (white) and top half (red) */}
          <Circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill={theme.color.surface.base}
          />
          <Path
            d={`M ${STROKE / 2} ${CENTER} A ${RADIUS} ${RADIUS} 0 0 1 ${
              SCAN_BUTTON_SIZE - STROKE / 2
            } ${CENTER} Z`}
            fill={pressed ? theme.color.brand.redDark : theme.color.brand.red}
          />
          {/* Outline and band */}
          <Circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            stroke={INK}
            strokeWidth={STROKE}
          />
          <Path
            d={`M ${STROKE} ${CENTER} H ${SCAN_BUTTON_SIZE - STROKE}`}
            stroke={INK}
            strokeWidth={STROKE}
          />
          {/* 18 px center button */}
          <Circle
            cx={CENTER}
            cy={CENTER}
            r={9}
            fill={theme.color.surface.base}
            stroke={INK}
            strokeWidth={STROKE}
          />
          <Circle
            cx={CENTER}
            cy={CENTER}
            r={3.5}
            fill={pressed ? theme.color.surface.selected : INK}
          />
        </Svg>
      )}
    </Pressable>
  );
}
