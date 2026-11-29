import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space[2],
    borderRadius: theme.radius.pill,
    borderWidth: 2,
    borderColor: theme.color.brand.red,
    width: "100%",
    height: 50,
    paddingHorizontal: theme.space[3],
    backgroundColor: theme.color.surface.base,
  },
  selectedCard: {
    borderColor: theme.color.brand.red,
    backgroundColor: theme.color.surface.selected,
  },
  icon: {
    width: 32,
    height: 32,
  },
  iconUnknown: {
    opacity: 0.35,
  },
  textNotFound: {
    color: theme.color.text.muted,
  },
  textFound: {
    color: theme.color.text.primary,
  },
  text: {
    ...theme.typography.system.body,
    textTransform: "capitalize",
  },
});

export default styles;
