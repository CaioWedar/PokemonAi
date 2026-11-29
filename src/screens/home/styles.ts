import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    paddingHorizontal: theme.space[3],
    gap: theme.space[4],
  },
  content: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space[4],
  },
  list: {
    flex: 1,
  },
  pokemonImageCardContainer: {
    gap: theme.space[3],
    flexDirection: "column",
    justifyContent: "center",
  },
});

export default styles;
