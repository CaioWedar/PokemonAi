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
  track: {
    flex: 1,
    height: 10,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.color.surface.selected,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: theme.radius.sm,
  },
  value: {
    width: 32,
    textAlign: "right",
    color: theme.color.text.primary,
    ...theme.typography.system.caption,
  },
});

export default styles;
