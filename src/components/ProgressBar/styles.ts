import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  track: {
    width: "100%",
    borderRadius: theme.radius.sm,
    backgroundColor: theme.color.surface.selected,
    overflow: "hidden",
  },
  sm: {
    height: 6,
  },
  md: {
    height: 10,
  },
  fill: {
    height: "100%",
    borderRadius: theme.radius.sm,
  },
});

export default styles;
