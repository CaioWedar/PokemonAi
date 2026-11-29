import theme from "@Style/theme";
import { StyleSheet } from "react-native";

export const ICON_BUTTON_SIZE = 44;

const styles = StyleSheet.create({
  base: {
    width: ICON_BUTTON_SIZE,
    height: ICON_BUTTON_SIZE,
    borderRadius: ICON_BUTTON_SIZE / 2,
    alignItems: "center",
    justifyContent: "center",
  },
  filled: {
    backgroundColor: theme.color.overlay.soft,
  },
  pressed: {
    opacity: 0.6,
  },
  disabled: {
    opacity: 0.4,
  },
});

export default styles;
