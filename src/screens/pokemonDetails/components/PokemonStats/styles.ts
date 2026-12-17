import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingVertical: theme.space[1],
    gap: theme.space[2],
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space[2],
  },
  label: {
    width: 36,
    color: theme.color.text.primary,
    ...theme.typography.pixel.number,
  },
  bar: {
    flex: 1,
    width: "auto",
  },
  value: {
    width: 32,
    textAlign: "right",
    color: theme.color.text.primary,
    ...theme.typography.system.caption,
  },
  totalRow: {
    marginTop: theme.space[1],
    paddingTop: theme.space[2],
    borderTopWidth: theme.border.width.thin,
    borderTopColor: theme.color.border.subtle,
  },
  totalValue: {
    fontWeight: "700",
  },
});

export default styles;
