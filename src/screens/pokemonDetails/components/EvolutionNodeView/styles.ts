import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.space[1],
  },
  branchColumn: {
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "center",
    gap: theme.space[2],
  },
  branchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space[1],
  },
  arrow: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: 48,
    paddingBottom: theme.space[2],
    transform: [{ rotate: "180deg" }],
  },
});

export default styles;
