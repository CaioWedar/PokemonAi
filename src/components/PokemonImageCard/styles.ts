import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    width: 140,
    height: 140,
    borderRadius: theme.radius.xl,
    borderColor: theme.color.brand.red,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: "100%",
  },
});

export default styles;
