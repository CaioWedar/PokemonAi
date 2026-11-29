import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const SWATCH_SIZE = 44;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.color.surface.base,
  },
  content: {
    paddingHorizontal: theme.space[4],
    gap: theme.space[6],
  },
  section: {
    gap: theme.space[3],
  },
  sectionTitle: {
    borderBottomWidth: theme.border.width.thin,
    borderBottomColor: theme.color.border.subtle,
    paddingBottom: theme.space[2],
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: theme.space[2],
  },
  swatch: {
    alignItems: "center",
    gap: theme.space[1],
    width: SWATCH_SIZE + theme.space[4],
  },
  swatchColor: {
    width: SWATCH_SIZE,
    height: SWATCH_SIZE,
    borderRadius: theme.radius.md,
    borderWidth: theme.border.width.thin,
    borderColor: theme.color.border.subtle,
  },
  caption: {
    ...theme.typography.system.caption,
    color: theme.color.text.secondary,
  },
  swatchName: {
    textAlign: "center",
  },
  heading: {
    ...theme.typography.system.heading,
    color: theme.color.text.primary,
  },
  body: {
    ...theme.typography.system.body,
    color: theme.color.text.primary,
  },
  label: {
    ...theme.typography.system.label,
    color: theme.color.text.primary,
  },
  spaceBar: {
    height: theme.space[3],
    backgroundColor: theme.color.brand.red,
    borderRadius: theme.radius.sm,
  },
  spaceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space[3],
  },
  spaceLabel: {
    width: 96,
  },
  radiusBox: {
    width: SWATCH_SIZE,
    height: SWATCH_SIZE,
    borderWidth: theme.border.width.default,
    borderColor: theme.color.ink,
    backgroundColor: theme.color.surface.muted,
  },
  tileRow: {
    flexDirection: "row",
    gap: theme.space[2],
  },
  skeletonRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space[3],
  },
  skeletonLines: {
    flex: 1,
    gap: theme.space[2],
  },
  iconOnDark: {
    padding: theme.space[2],
    borderRadius: theme.radius.lg,
    backgroundColor: theme.color.camera.panel,
  },
});

export default styles;
