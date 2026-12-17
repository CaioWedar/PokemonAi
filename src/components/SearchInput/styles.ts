import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 40,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space[2],
    paddingHorizontal: theme.space[3],
    borderRadius: theme.radius.md,
    borderWidth: theme.border.width.default,
    borderColor: theme.color.transparent,
    backgroundColor: theme.color.surface.muted,
  },
  focused: {
    borderColor: theme.color.ink,
  },
  input: {
    flex: 1,
    ...theme.typography.system.body,
    color: theme.color.text.primary,
    paddingVertical: 0,
  },
});

export default styles;
