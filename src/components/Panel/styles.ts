import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  base: {
    width: "100%",
    backgroundColor: theme.color.surface.base,
    borderWidth: theme.border.width.default,
    borderRadius: theme.radius.lg,
    padding: theme.space[4],
    gap: theme.space[4],
  },
  dashed: {
    borderStyle: "dashed",
  },
});

export default styles;
