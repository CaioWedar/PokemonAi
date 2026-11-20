import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  spriteButton: {
    alignItems: "center",
    justifyContent: "center",
  },
  sprite: {
    width: 48,
    height: 48,
  },
  spriteCurrent: {
    opacity: 1,
  },
  spriteDimmed: {
    opacity: 0.55,
  },
  spriteUnknown: {
    opacity: 0.35,
  },
});

export default styles;
