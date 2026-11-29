import { EVOLUTION_SPRITE_SIZE } from "@Screens/pokemonDetails/components/EvolutionSprite/styles";
import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const LINE = theme.border.width.thick;
// Arrows and connectors line up with the middle of the sprite, not the label.
const SPRITE_CENTER = EVOLUTION_SPRITE_SIZE / 2;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  arrowSlot: {
    height: EVOLUTION_SPRITE_SIZE,
    justifyContent: "center",
    paddingHorizontal: theme.space[1],
  },
  // Short line from the parent to the vertical trunk of a branch.
  stub: {
    width: theme.space[2],
    height: LINE,
    marginTop: SPRITE_CENTER - LINE / 2,
    backgroundColor: theme.color.ink,
  },
  branches: {
    gap: theme.space[2],
  },
  // Vertical line joining every branch, from the first sprite to the last.
  trunk: {
    position: "absolute",
    left: 0,
    width: LINE,
    top: SPRITE_CENTER - LINE / 2,
    backgroundColor: theme.color.ink,
    borderRadius: LINE / 2,
  },
  branchRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  branchArrowSlot: {
    height: EVOLUTION_SPRITE_SIZE,
    justifyContent: "center",
    paddingRight: theme.space[1],
  },
});

export default styles;
