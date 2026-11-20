import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing.sm,
  },
  branchColumn: {
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "center",
    gap: theme.spacing.md,
  },
  branchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm,
  },
  arrow: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: 48,
    paddingBottom: theme.spacing.md,
    transform: [{ rotate: "180deg" }],
  },
});

export default styles;
