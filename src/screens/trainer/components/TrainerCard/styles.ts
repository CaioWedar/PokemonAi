import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const AVATAR_SIZE = 64;

const styles = StyleSheet.create({
  card: {
    width: "100%",
    borderWidth: theme.border.width.thick,
    borderColor: theme.color.ink,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.color.surface.base,
    overflow: "hidden",
  },
  strip: {
    backgroundColor: theme.color.brand.red,
    paddingVertical: theme.space[2],
    paddingHorizontal: theme.space[4],
    borderBottomWidth: theme.border.width.thick,
    borderBottomColor: theme.color.ink,
  },
  body: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.space[4],
    padding: theme.space[4],
  },
  avatar: {
    width: AVATAR_SIZE + theme.space[2],
    height: AVATAR_SIZE + theme.space[2],
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.radius.md,
    borderWidth: theme.border.width.default,
    borderColor: theme.color.ink,
    backgroundColor: theme.color.surface.muted,
  },
  avatarImage: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
  },
  info: {
    flex: 1,
    gap: theme.space[1],
  },
  name: {
    ...theme.typography.system.heading,
    color: theme.color.text.primary,
  },
  since: {
    ...theme.typography.system.caption,
    color: theme.color.text.secondary,
  },
});

export default styles;
