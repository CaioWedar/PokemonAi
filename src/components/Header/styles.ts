import theme from "@Style/theme";
import { StyleSheet } from "react-native";

export const HEADER_LOGO_HEIGHT = 48;
/** Header height below the status bar inset. */
export const HEADER_CONTENT_HEIGHT = HEADER_LOGO_HEIGHT + theme.space[3];

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: theme.color.surface.base,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 2,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: theme.space[6],
    paddingBottom: theme.space[3],
  },
  backButton: {
    position: "absolute",
    left: theme.space[3],
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
});

export default styles;
