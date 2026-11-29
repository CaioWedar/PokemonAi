import theme from "@Style/theme";
import Svg, { Circle, Path } from "react-native-svg";

type TrainerIconProps = {
  size?: number;
  color?: string;
};

/** Trainer silhouette with a cap, used in the TabBar. */
export default function TrainerIcon({
  size = 24,
  color = theme.color.text.muted,
}: TrainerIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={9} r={4} stroke={color} strokeWidth={2} />
      <Path
        d="M7.5 7.5C8 4.5 10 3 12 3s4 1.5 4.5 4.5H19"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M4.5 21c.8-3.8 3.9-6 7.5-6s6.7 2.2 7.5 6"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}
