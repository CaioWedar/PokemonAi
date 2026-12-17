import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  base: {
    backgroundColor: theme.color.surface.selected,
  },
  block: {
    borderRadius: theme.radius.lg,
  },
  line: {
    borderRadius: theme.radius.sm,
  },
  circle: {
    borderRadius: theme.radius.pill,
  },
});

export default styles;
