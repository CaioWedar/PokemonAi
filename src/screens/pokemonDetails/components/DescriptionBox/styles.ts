import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingVertical: theme.space[1],
  },
  text: {
    color: theme.color.text.primary,
    ...theme.typography.system.body,
  },
});

export default styles;
