import theme from "@Style/theme";
import { StyleSheet } from "react-native";

export const METHOD_ICON_SIZE = 24;
// Same height for every label so arrows stay aligned in a row.
const LABEL_HEIGHT = METHOD_ICON_SIZE;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space[1],
  },
  right: {
    paddingHorizontal: theme.space[1] / 2,
  },
  down: {
    paddingVertical: theme.space[1],
  },
  label: {
    height: LABEL_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: METHOD_ICON_SIZE,
    height: METHOD_ICON_SIZE,
  },
  caption: {
    ...theme.typography.system.caption,
    color: theme.color.text.secondary,
  },
  heart: {
    ...theme.typography.system.label,
    color: theme.color.brand.red,
  },
  rotateDown: {
    transform: [{ rotate: "90deg" }],
  },
});

export default styles;
