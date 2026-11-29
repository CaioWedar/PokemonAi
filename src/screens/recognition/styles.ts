import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.color.camera.background,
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
    backgroundColor: theme.color.surface.base,
    zIndex: 10,
  },
  closeButton: {
    position: "absolute",
    left: theme.space[3],
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 22,
    backgroundColor: theme.color.overlay.soft,
    zIndex: 20,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.color.camera.panel,
    gap: theme.space[3],
    padding: theme.space[6],
  },
  message: {
    color: theme.color.camera.textSubtle,
    ...theme.typography.system.body,
    textAlign: "center",
  },
  errorText: {
    color: theme.color.status.danger,
    ...theme.typography.system.heading,
  },
  detectionBox: {
    position: "absolute",
    borderWidth: 2,
    borderColor: theme.color.brand.red,
    borderRadius: theme.radius.sm,
  },
  detectionLabelWrap: {
    position: "absolute",
    top: -22,
    left: 0,
    backgroundColor: theme.color.camera.detectionLabel,
    paddingHorizontal: theme.space[2],
    paddingVertical: theme.space[1],
    borderRadius: theme.radius.sm,
  },
  detectionLabel: {
    color: theme.color.text.inverse,
    ...theme.typography.system.caption,
    fontWeight: "700",
  },
  overlay: {
    position: "absolute",
    bottom: 48,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  card: {
    borderRadius: theme.radius.xl,
    paddingVertical: theme.space[4],
    paddingHorizontal: theme.space[8],
    alignItems: "center",
    borderWidth: 2,
    minWidth: 220,
  },
  cardDetected: {
    backgroundColor: theme.color.overlay.strong,
    borderColor: theme.color.brand.red,
  },
  cardSearching: {
    backgroundColor: theme.color.overlay.soft,
    borderColor: theme.color.camera.borderMuted,
  },
  cardTitle: {
    color: theme.color.status.danger,
    ...theme.typography.system.label,
    fontWeight: "700",
    letterSpacing: 2,
    textTransform: "uppercase",
    marginBottom: theme.space[2],
  },
  cardPokemon: {
    color: theme.color.text.inverse,
    ...theme.typography.system.heading,
    marginBottom: theme.space[1],
    textAlign: "center",
  },
  cardConfidence: {
    color: theme.color.camera.textSubtle,
    ...theme.typography.system.label,
    fontWeight: "400",
    textAlign: "center",
  },
  cardDebug: {
    color: theme.color.text.muted,
    ...theme.typography.system.caption,
    marginTop: theme.space[2],
    textAlign: "center",
  },
  button: {
    marginTop: theme.space[2],
    backgroundColor: theme.color.brand.red,
    paddingVertical: theme.space[3],
    paddingHorizontal: theme.space[8],
    borderRadius: theme.radius.lg,
  },
  buttonText: {
    color: theme.color.text.inverse,
    ...theme.typography.system.label,
  },
});

export default styles;
