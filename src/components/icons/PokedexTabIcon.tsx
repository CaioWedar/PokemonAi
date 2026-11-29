import theme from "@Style/theme";
import Svg, { Circle, Rect } from "react-native-svg";

type PokedexTabIconProps = {
  size?: number;
  color?: string;
};

/** Tiny Pokédex device (shell, lens, LED) used in the TabBar. */
export default function PokedexTabIcon({
  size = 24,
  color = theme.color.text.muted,
}: PokedexTabIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect
        x={3}
        y={2.5}
        width={18}
        height={19}
        rx={4}
        stroke={color}
        strokeWidth={2}
      />
      <Circle cx={10} cy={10} r={4} stroke={color} strokeWidth={2} />
      <Circle cx={17} cy={6.5} r={1.25} fill={color} />
      <Rect x={7} y={16.5} width={10} height={2} rx={1} fill={color} />
    </Svg>
  );
}
