import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    paddingHorizontal: theme.spacing.xl,
    marginTop: theme.spacing.gigantic,
  },
  scroll: {
    flex: 1,
    width: "100%",
  },
  scrollContent: {
    width: "100%",
    flexDirection: "column",
    alignItems: "center",
    gap: theme.spacing.xxxl,
  },
  pokemonSprite: {
    width: 180,
    height: 180,
  },
  typesRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing.lg,
  },
  typeBadge: {
    height: 32,
    width: 100,
  },
  infoPanel: {
    width: "100%",
    backgroundColor: theme.colors.background.primary,
    borderWidth: 2,
    borderRadius: theme.radii.lg,
    padding: theme.spacing.xl,
    gap: theme.spacing.xxl,
  },
  lockedContent: {
    alignItems: "center",
    gap: theme.spacing.xxxl,
    paddingHorizontal: theme.spacing.screen,
  },
  lockedTitle: {
    color: theme.colors.state.unknown,
    fontSize: theme.fonts.size.xxl,
    fontWeight: theme.fonts.weight.bold,
  },
  lockedMessage: {
    color: theme.colors.text.primary,
    fontSize: theme.fonts.size.lg,
    textAlign: "center",
  },
  separator: {
    height: 2,
    width: "100%",
    alignSelf: "stretch",
  },
});

export default styles;
