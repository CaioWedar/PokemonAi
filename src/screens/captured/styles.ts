import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const SPRITE_SIZE = 150;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.color.surface.base,
  },
  hero: {
    alignItems: "center",
    gap: theme.space[2],
    paddingHorizontal: theme.space[4],
    paddingBottom: theme.space[6],
    borderBottomLeftRadius: theme.radius.xl * 2,
    borderBottomRightRadius: theme.radius.xl * 2,
  },
  sprite: {
    width: SPRITE_SIZE,
    height: SPRITE_SIZE,
  },
  number: {
    opacity: 0.8,
  },
  genus: {
    ...theme.typography.system.label,
    opacity: 0.9,
  },
  body: {
    flex: 1,
    paddingHorizontal: theme.space[4],
    paddingTop: theme.space[5],
    gap: theme.space[4],
  },
  types: {
    flexDirection: "row",
    justifyContent: "center",
    gap: theme.space[2],
  },
  entry: {
    gap: theme.space[3],
    padding: theme.space[4],
    borderRadius: theme.radius.lg,
    backgroundColor: theme.color.surface.muted,
  },
  entryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  entryDate: {
    ...theme.typography.system.label,
    color: theme.color.text.secondary,
  },
  actions: {
    paddingHorizontal: theme.space[4],
    gap: theme.space[3],
  },
});

export default styles;
