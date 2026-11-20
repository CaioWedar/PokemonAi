import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.dark,
  },
  camera: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  overlayFill: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  fadeOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: theme.colors.background.primary,
    zIndex: 10,
  },
  closeButton: {
    position: "absolute",
    left: theme.spacing.xl,
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 22,
    backgroundColor: theme.colors.background.overlaySoft,
    zIndex: 20,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.background.elevatedDark,
    gap: theme.spacing.xxl,
    padding: theme.spacing.screen,
  },
  message: {
    color: theme.colors.text.subtle,
    fontSize: theme.fonts.size.lg,
    textAlign: "center",
  },
  errorText: {
    color: theme.colors.text.danger,
    fontSize: theme.fonts.size.xl,
    fontWeight: theme.fonts.weight.bold,
  },
  detectionBox: {
    position: "absolute",
    borderWidth: 2,
    borderColor: theme.colors.border.primary,
    borderRadius: theme.radii.sm,
  },
  detectionLabelWrap: {
    position: "absolute",
    top: -22,
    left: 0,
    backgroundColor: theme.colors.background.detectionLabel,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radii.sm,
  },
  detectionLabel: {
    color: theme.colors.text.inverse,
    fontSize: theme.fonts.size.sm,
    fontWeight: theme.fonts.weight.bold,
  },
  overlay: {
    position: "absolute",
    bottom: 48,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  card: {
    borderRadius: theme.radii.xl,
    paddingVertical: theme.spacing.xxxl,
    paddingHorizontal: theme.spacing.cardHorizontal,
    alignItems: "center",
    borderWidth: 2,
    minWidth: 220,
  },
  cardDetected: {
    backgroundColor: theme.colors.background.overlay,
    borderColor: theme.colors.border.primary,
  },
  cardSearching: {
    backgroundColor: theme.colors.background.overlaySoft,
    borderColor: theme.colors.border.muted,
  },
  cardTitle: {
    color: theme.colors.text.danger,
    fontSize: 13,
    fontWeight: theme.fonts.weight.bold,
    letterSpacing: 2,
    textTransform: "uppercase",
    marginBottom: theme.spacing.md,
  },
  cardPokemon: {
    color: theme.colors.text.inverse,
    fontSize: theme.fonts.size.xxl,
    fontWeight: theme.fonts.weight.bold,
    marginBottom: theme.spacing.sm,
    textAlign: "center",
  },
  cardConfidence: {
    color: theme.colors.text.subtle,
    fontSize: theme.fonts.size.md,
    textAlign: "center",
  },
  cardDebug: {
    color: theme.colors.text.muted,
    fontSize: theme.fonts.size.xs,
    marginTop: theme.spacing.md,
    textAlign: "center",
  },
  button: {
    marginTop: theme.spacing.lg,
    backgroundColor: theme.colors.brand.pokedexRed,
    paddingVertical: theme.spacing.xxl,
    paddingHorizontal: theme.spacing.cardHorizontal,
    borderRadius: theme.radii.md,
  },
  buttonText: {
    color: theme.colors.text.inverse,
    fontSize: theme.fonts.size.lg,
    fontWeight: theme.fonts.weight.semiBold,
  },
});

export default styles;
