import { StyleSheet } from "react-native";

export const SCAN_BUTTON_SIZE = 64;

const styles = StyleSheet.create({
  base: {
    width: SCAN_BUTTON_SIZE,
    height: SCAN_BUTTON_SIZE,
    borderRadius: SCAN_BUTTON_SIZE / 2,
  },
  pressed: {
    transform: [{ scale: 0.94 }],
  },
  disabled: {
    opacity: 0.4,
  },
});

export default styles;
