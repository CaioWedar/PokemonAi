import { StyleSheet } from "react-native";

import { RING_SIZE } from "./geometry";

const styles = StyleSheet.create({
  container: {
    width: RING_SIZE,
    height: RING_SIZE,
  },
  layer: {
    ...StyleSheet.absoluteFill,
  },
  star: {
    position: "absolute",
  },
});

export default styles;
