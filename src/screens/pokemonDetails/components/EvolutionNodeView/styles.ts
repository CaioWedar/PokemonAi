import { EVOLUTION_SPRITE_SIZE } from "@Screens/pokemonDetails/components/EvolutionSprite/styles";
import { METHOD_ICON_SIZE } from "@Screens/pokemonDetails/components/EvolutionStep/styles";
import theme from "@Style/theme";
import { StyleSheet } from "react-native";

const ARROW_HEIGHT = 20;
// In a side-by-side row the sprites are pushed down so the arrow (which sits
// under its method label) lines up with the middle of each sprite.
const SPRITE_DROP =
  METHOD_ICON_SIZE +
  theme.space[1] +
  ARROW_HEIGHT / 2 -
  EVOLUTION_SPRITE_SIZE / 2;

const styles = StyleSheet.create({
  row: {
    width: "100%",
    flexDirection: "row",
    alignItems: "flex-start",
  },
  spriteInRow: {
    marginTop: SPRITE_DROP,
  },
  stepSlot: {
    flex: 1,
    alignItems: "center",
  },
  split: {
    alignItems: "center",
  },
  branches: {
    flexDirection: "row",
    justifyContent: "center",
    gap: theme.space[2],
  },
  branch: {
    alignItems: "center",
  },
});

export default styles;
