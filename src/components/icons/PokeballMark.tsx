import theme from "@Style/theme";
import Svg, { Circle, Path } from "react-native-svg";

type PokeballMarkProps = {
  size?: number;
};

/** Small Pokéball shown next to Pokémon discovered with the camera. */
export default function PokeballMark({ size = 16 }: PokeballMarkProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16">
      <Circle cx={8} cy={8} r={7} fill={theme.color.surface.base} />
      <Path d="M1 8a7 7 0 0 1 14 0Z" fill={theme.color.brand.red} />
      <Circle
        cx={8}
        cy={8}
        r={7}
        fill="none"
        stroke={theme.color.ink}
        strokeWidth={1.5}
      />
      <Path d="M1.5 8h13" stroke={theme.color.ink} strokeWidth={1.5} />
      <Circle
        cx={8}
        cy={8}
        r={2.25}
        fill={theme.color.surface.base}
        stroke={theme.color.ink}
        strokeWidth={1.5}
      />
    </Svg>
  );
}
