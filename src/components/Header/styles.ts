import theme from "@Style/theme";
import { StyleSheet } from "react-native";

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
  cameraButton: {
    position: "absolute",
    right: theme.space[3],
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  cameraIcon: {
    width: 36,
    height: 36,
  },
});

export default styles;
