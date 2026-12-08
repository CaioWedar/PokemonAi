import theme from "@Style/theme";
import { StyleSheet } from "react-native";

export const SELECTED_COLUMN_WIDTH = 148;
export const LIST_FADE = { start: theme.space[8] * 2, end: 0 };

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    gap: theme.space[3],
  },
  top: {
    paddingHorizontal: theme.space[4],
    gap: theme.space[3],
  },
  chips: {
    flexDirection: "row",
    gap: theme.space[2],
  },
  browser: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: theme.space[4],
    paddingRight: theme.space[3],
    gap: theme.space[3],
  },
  selected: {
    width: SELECTED_COLUMN_WIDTH,
    alignItems: "center",
    gap: theme.space[2],
  },
  selectedNumber: {
    marginTop: theme.space[1],
  },
  selectedName: {
    textAlign: "center",
  },
  detailsButton: {
    alignSelf: "stretch",
    marginTop: theme.space[1],
  },
  list: {
    flex: 1,
    alignSelf: "stretch",
  },
  empty: {
    flex: 1,
    justifyContent: "center",
  },
});

export default styles;
