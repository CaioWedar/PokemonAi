import { ICON_BUTTON_SIZE } from "@Components/IconButton/styles";
import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const SLOT_HEIGHT = 64;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.color.camera.background,
  },
  camera: {
    ...StyleSheet.absoluteFill,
  },
  topBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: theme.space[4],
  },
  topBarSpacer: {
    width: ICON_BUTTON_SIZE,
  },
  stage: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  labelSlot: {
    height: SLOT_HEIGHT,
    justifyContent: "flex-end",
    paddingBottom: theme.space[3],
  },
  label: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space[2],
    paddingVertical: theme.space[2],
    paddingHorizontal: theme.space[3],
    borderRadius: theme.radius.pill,
    backgroundColor: theme.color.brand.red,
  },
  labelConfidence: {
    ...theme.typography.system.caption,
    color: theme.color.text.inverse,
    opacity: 0.85,
  },
  hintSlot: {
    height: SLOT_HEIGHT,
    justifyContent: "flex-start",
    paddingTop: theme.space[4],
  },
  hint: {
    ...theme.typography.system.label,
    color: theme.color.text.inverse,
    textAlign: "center",
    textShadowColor: theme.color.overlay.strong,
    textShadowRadius: 6,
  },
  sheet: {
    backgroundColor: theme.color.surface.base,
    borderTopLeftRadius: theme.radius.xl * 2,
    borderTopRightRadius: theme.radius.xl * 2,
    paddingTop: theme.space[5],
    paddingHorizontal: theme.space[4],
    gap: theme.space[2],
  },
  sheetBody: {
    ...theme.typography.system.body,
    color: theme.color.text.secondary,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space[4],
    padding: theme.space[6],
    backgroundColor: theme.color.camera.panel,
  },
  message: {
    ...theme.typography.system.body,
    color: theme.color.camera.textSubtle,
    textAlign: "center",
  },
});

export default styles;
