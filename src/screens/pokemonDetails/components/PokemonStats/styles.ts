import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingVertical: theme.spacing.sm,
    gap: theme.spacing.lg,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.lg,
  },
  label: {
    width: 36,
    color: theme.colors.text.primary,
    fontFamily: theme.fonts.family.regular,
    fontSize: theme.fonts.size.sm,
    fontWeight: theme.fonts.weight.semiBold,
  },
  track: {
    flex: 1,
    height: 10,
    borderRadius: theme.radii.sm,
    backgroundColor: theme.colors.state.selected,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: theme.radii.sm,
  },
  value: {
    width: 32,
    textAlign: "right",
    color: theme.colors.text.primary,
    fontFamily: theme.fonts.family.regular,
    fontSize: theme.fonts.size.sm,
  },
});

export default styles;
