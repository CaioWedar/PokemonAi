import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space[3],
    paddingVertical: theme.space[3],
    borderBottomWidth: theme.border.width.thin,
    borderBottomColor: theme.color.border.subtle,
  },
  pressed: {
    backgroundColor: theme.color.surface.muted,
  },
  icon: {
    width: 40,
    height: 40,
  },
  texts: {
    flex: 1,
    gap: theme.space[1] / 2,
  },
  name: {
    ...theme.typography.system.body,
    color: theme.color.text.primary,
  },
  date: {
    ...theme.typography.system.caption,
    color: theme.color.text.secondary,
  },
});

export default styles;
