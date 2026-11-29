import theme from "@Style/theme";
import { StyleSheet } from "react-native";

export const EVOLUTION_SPRITE_SIZE = 48;
export const EVOLUTION_NODE_WIDTH = 64;

const styles = StyleSheet.create({
  node: {
    width: EVOLUTION_NODE_WIDTH,
    alignItems: "center",
    gap: theme.space[1],
  },
  spriteFrame: {
    width: EVOLUTION_SPRITE_SIZE,
    height: EVOLUTION_SPRITE_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
  // Marks the Pokémon being viewed.
  underline: {
    width: 28,
    height: theme.border.width.thick,
    borderRadius: theme.border.width.thick,
    backgroundColor: "transparent",
  },
  underlineCurrent: {
    backgroundColor: theme.color.brand.red,
  },
  sprite: {
    width: EVOLUTION_SPRITE_SIZE,
    height: EVOLUTION_SPRITE_SIZE,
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
