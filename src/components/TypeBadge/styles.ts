import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  base: {
    alignSelf: "flex-start",
    alignItems: "center",
    borderRadius: theme.radius.pill,
    paddingVertical: theme.space[1],
    paddingHorizontal: theme.space[3],
  },
  md: {
    minWidth: 88,
  },
  text: {
    ...theme.typography.system.label,
    textTransform: "capitalize",
  },
  textSm: {
    ...theme.typography.system.caption,
    fontWeight: "600",
    textTransform: "capitalize",
  },
});

export default styles;
