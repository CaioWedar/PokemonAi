import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.lg,
    borderRadius: theme.radii.pill,
    borderWidth: 2,
    borderColor: theme.colors.border.primary,
    width: "100%",
    height: 50,
    paddingHorizontal: theme.spacing.xl,
    backgroundColor: theme.colors.background.primary,
  },
  selectedCard: {
    borderColor: theme.colors.border.primary,
    backgroundColor: theme.colors.state.selected,
  },
  icon: {
    width: 32,
    height: 32,
  },
  iconUnknown: {
    opacity: 0.35,
  },
  textNotFound: {
    color: theme.colors.state.unknown,
  },
  textFound: {
    color: theme.colors.text.primary,
  },
  text: {
    fontFamily: theme.fonts.family.regular,
    fontSize: theme.fonts.size.lg,
    textTransform: "capitalize",
  },
});

export default styles;
