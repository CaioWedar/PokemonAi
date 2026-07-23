import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    paddingHorizontal: theme.spacing.xl,
    gap: theme.spacing.xxxl,
  },
  content: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.xxxl,
  },
  list: {
    flex: 1,
  },
  pokemonImageCardContainer: {
    gap: theme.spacing.xl,
    flexDirection: "column",
    justifyContent: "center",
  },
});

export default styles;
