import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.color.brand.red,
    padding: theme.space[5],
    borderRadius: theme.radius.xl,
    borderWidth: 4,
    borderColor: theme.color.brand.redDark,
  },
  text: {
    color: theme.color.text.inverse,
    ...theme.typography.system.label,
    textTransform: "uppercase",
    textAlign: "center",
  },
});

export default styles;
