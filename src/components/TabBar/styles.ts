import { SCAN_BUTTON_SIZE } from "@Components/ScanButton/styles";
import theme from "@Style/theme";
import { StyleSheet } from "react-native";

export const TAB_BAR_HEIGHT = 64;
// How far the ScanButton rises above the bar's top edge.
const SCAN_BUTTON_LIFT = theme.space[6];

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 2,
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: theme.color.surface.base,
    borderTopWidth: theme.border.width.thin,
    borderTopColor: theme.color.border.subtle,
  },
  tab: {
    flex: 1,
    height: TAB_BAR_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space[1],
  },
  tabLabel: {
    ...theme.typography.system.caption,
    color: theme.color.text.muted,
  },
  tabLabelActive: {
    color: theme.color.brand.red,
    fontWeight: "700",
  },
  scanSlot: {
    width: SCAN_BUTTON_SIZE + theme.space[4],
    alignItems: "center",
  },
  scanButton: {
    marginTop: -SCAN_BUTTON_LIFT,
  },
});

export default styles;
