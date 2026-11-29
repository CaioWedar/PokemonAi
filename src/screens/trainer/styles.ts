import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingHorizontal: theme.space[4],
    gap: theme.space[5],
  },
  metrics: {
    flexDirection: "row",
    gap: theme.space[2],
  },
  section: {
    gap: theme.space[1],
  },
  emptyCaptures: {
    paddingVertical: theme.space[4],
  },
});

export default styles;
