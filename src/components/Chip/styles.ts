import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  base: {
    borderRadius: theme.radius.pill,
    borderWidth: theme.border.width.thin,
    borderColor: theme.color.ink,
    backgroundColor: theme.color.surface.base,
    paddingVertical: theme.space[2] - theme.space[1] / 2,
    paddingHorizontal: theme.space[3],
  },
  selected: {
    backgroundColor: theme.color.ink,
  },
  pressed: {
    opacity: 0.7,
  },
  text: {
    ...theme.typography.system.label,
    color: theme.color.ink,
  },
  textSelected: {
    color: theme.color.text.inverse,
  },
});

export default styles;
