import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space[2],
    borderRadius: theme.radius.pill,
    borderWidth: theme.border.width.default,
    borderColor: theme.color.brand.red,
    width: "100%",
    height: 50,
    paddingLeft: theme.space[2],
    paddingRight: theme.space[3],
    backgroundColor: theme.color.surface.base,
  },
  selectedCard: {
    backgroundColor: theme.color.surface.selected,
  },
  icon: {
    width: 32,
    height: 32,
  },
  iconUnknown: {
    opacity: 0.35,
  },
  texts: {
    flex: 1,
  },
  name: {
    ...theme.typography.system.body,
    color: theme.color.text.primary,
  },
  nameUnknown: {
    color: theme.color.text.muted,
  },
});

export default styles;
