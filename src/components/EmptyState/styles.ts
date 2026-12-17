import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: theme.space[4],
    paddingHorizontal: theme.space[6],
    paddingVertical: theme.space[8],
  },
  illustration: {
    width: 96,
    height: 96,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    textAlign: "center",
  },
  body: {
    ...theme.typography.system.body,
    color: theme.color.text.secondary,
    textAlign: "center",
  },
});

export default styles;
