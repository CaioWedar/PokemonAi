import PokeballPokemonBackground from "@Assets/images/svg/PokeballPokemonBackground";
import { POKEBALL_VISIBILITY_DURATION } from "@Constants/animation";
import { useWindowDimensions } from "react-native";
import Animated, {
  interpolate,
  type SharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import styles from "./styles";

type PokeballLayerProps = {
  progress: SharedValue<number>;
  isVisible: boolean;
};

export default function PokeballLayer({
  progress,
  isVisible,
}: PokeballLayerProps) {
  const { width, height } = useWindowDimensions();
  const pokeballSize = Math.min(Math.max(width * 1.15, 360), 560);
  const startX = -pokeballSize / 2;
  const endX = width - pokeballSize / 2;

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: withTiming(isVisible ? 0.2 : 0, {
      duration: POKEBALL_VISIBILITY_DURATION,
    }),
    transform: [
      {
        translateX: interpolate(progress.value, [0, 1], [startX, endX]),
      },
    ],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.container,
        {
          width: pokeballSize,
          height: pokeballSize,
          top: height / 2 - pokeballSize / 2,
        },
        animatedStyle,
      ]}
    >
      <PokeballPokemonBackground width="100%" height="100%" />
    </Animated.View>
  );
}
