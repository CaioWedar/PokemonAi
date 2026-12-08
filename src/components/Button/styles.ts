import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space[2],
    borderRadius: theme.radius.lg,
    borderWidth: theme.border.width.thick,
    borderColor: theme.color.transparent,
  },
  sizeMd: {
    paddingVertical: theme.space[3],
    paddingHorizontal: theme.space[5],
  },
  sizeLg: {
    paddingVertical: theme.space[4],
    paddingHorizontal: theme.space[6],
  },
  primary: {
    backgroundColor: theme.color.brand.red,
    borderColor: theme.color.brand.redDark,
  },
  primaryPressed: {
    backgroundColor: theme.color.brand.redDark,
  },
  secondary: {
    backgroundColor: theme.color.surface.base,
    borderColor: theme.color.ink,
  },
  secondaryPressed: {
    backgroundColor: theme.color.surface.selected,
  },
  ghost: {
    backgroundColor: theme.color.transparent,
  },
  ghostPressed: {
    backgroundColor: theme.color.surface.muted,
  },
  disabled: {
    opacity: 0.4,
  },
  text: {
    ...theme.typography.system.label,
    textTransform: "uppercase",
    textAlign: "center",
  },
  textPrimary: {
    color: theme.color.text.inverse,
  },
  textSecondary: {
    color: theme.color.ink,
  },
});

export default styles;
