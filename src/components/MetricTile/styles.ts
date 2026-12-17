import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  base: {
    flex: 1,
    backgroundColor: theme.color.surface.muted,
    borderRadius: theme.radius.md,
    padding: theme.space[3],
    gap: theme.space[2],
  },
  label: {
    ...theme.typography.system.caption,
    color: theme.color.text.secondary,
  },
});

export default styles;
