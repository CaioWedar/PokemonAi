import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.brand.pokedexRed,
    padding: theme.spacing.huge,
    borderRadius: theme.radii.lg,
    borderWidth: 4,
    borderColor: theme.colors.brand.pokedexDarkRed,
  },
  text: {
    color: theme.colors.text.inverse,
    fontFamily: theme.fonts.family.heading,
    fontWeight: theme.fonts.weight.bold,
    fontSize: theme.fonts.size.lg,
    textTransform: "uppercase",
    textAlign: "center",
  },
});

export default styles;
