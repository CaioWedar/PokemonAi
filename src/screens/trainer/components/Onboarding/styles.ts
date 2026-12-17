import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const AVATAR_OPTION_SIZE = 72;

const styles = StyleSheet.create({
  container: {
    gap: theme.space[5],
  },
  intro: {
    alignItems: "center",
    gap: theme.space[3],
  },
  title: {
    textAlign: "center",
  },
  body: {
    ...theme.typography.system.body,
    color: theme.color.text.secondary,
    textAlign: "center",
  },
  field: {
    gap: theme.space[2],
  },
  label: {
    ...theme.typography.system.label,
    color: theme.color.text.primary,
  },
  input: {
    ...theme.typography.system.body,
    height: 48,
    paddingHorizontal: theme.space[3],
    paddingVertical: 0,
    borderRadius: theme.radius.md,
    borderWidth: theme.border.width.default,
    borderColor: theme.color.border.subtle,
    backgroundColor: theme.color.surface.muted,
    color: theme.color.text.primary,
  },
  inputFocused: {
    borderColor: theme.color.ink,
  },
  avatars: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: theme.space[3],
  },
  avatarOption: {
    width: AVATAR_OPTION_SIZE + theme.space[4],
    height: AVATAR_OPTION_SIZE + theme.space[4],
    alignItems: "center",
    justifyContent: "center",
    borderRadius: theme.radius.lg,
    borderWidth: theme.border.width.default,
    borderColor: theme.color.border.subtle,
    backgroundColor: theme.color.surface.base,
  },
  avatarSelected: {
    borderWidth: theme.border.width.thick,
    borderColor: theme.color.ink,
    backgroundColor: theme.color.surface.muted,
  },
  avatarImage: {
    width: AVATAR_OPTION_SIZE,
    height: AVATAR_OPTION_SIZE,
  },
});

export default styles;
