import theme from "@Style/theme";
import { StyleSheet } from "react-native";

export const DISCOVERY_ICON_SIZE = 32;

const styles = StyleSheet.create({
  panel: {
    padding: theme.space[3],
    gap: theme.space[2],
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  icons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  icon: {
    width: DISCOVERY_ICON_SIZE,
    height: DISCOVERY_ICON_SIZE,
  },
  iconLocked: {
    opacity: 0.3,
  },
});

export default styles;
