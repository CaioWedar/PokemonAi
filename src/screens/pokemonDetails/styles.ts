import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  body: {
    paddingHorizontal: theme.space[4],
    paddingTop: theme.space[4],
    gap: theme.space[4],
  },
  typesRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: theme.space[2],
  },
  metrics: {
    flexDirection: "row",
    gap: theme.space[2],
  },
  description: {
    ...theme.typography.system.body,
    color: theme.color.text.primary,
  },
  captureText: {
    ...theme.typography.system.body,
    color: theme.color.text.secondary,
  },
  skeletonBody: {
    paddingHorizontal: theme.space[4],
    paddingTop: theme.space[4],
    gap: theme.space[4],
  },
  skeletonRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: theme.space[2],
  },
  lockedMessage: {
    ...theme.typography.system.body,
    color: theme.color.text.secondary,
    textAlign: "center",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
  },
});

export default styles;
