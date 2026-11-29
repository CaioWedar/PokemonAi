import theme from "@Style/theme";
import { StyleSheet } from "react-native";

export const EVOLUTION_SPRITE_SIZE = 52;
export const EVOLUTION_NODE_WIDTH = 76;

const styles = StyleSheet.create({
  node: {
    width: EVOLUTION_NODE_WIDTH,
    alignItems: "center",
    gap: theme.space[1],
  },
  spriteFrame: {
    width: EVOLUTION_SPRITE_SIZE,
    height: EVOLUTION_SPRITE_SIZE,
    borderRadius: theme.radius.pill,
    alignItems: "center",
    justifyContent: "center",
  },
  spriteFrameCurrent: {
    backgroundColor: theme.color.surface.muted,
    borderWidth: theme.border.width.default,
    borderColor: theme.color.ink,
  },
  sprite: {
    width: 44,
    height: 44,
  },
  spriteUnknown: {
    opacity: 0.35,
  },
  label: {
    ...theme.typography.system.caption,
    color: theme.color.text.secondary,
    textAlign: "center",
  },
  labelCurrent: {
    color: theme.color.text.primary,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.6,
  },
});

export default styles;
