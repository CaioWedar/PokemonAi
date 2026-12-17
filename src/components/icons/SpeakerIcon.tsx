import theme from "@Style/theme";
import Svg, { Path } from "react-native-svg";

type SpeakerIconProps = {
  size?: number;
  color?: string;
};

export default function SpeakerIcon({
  size = 24,
  color = theme.color.ink,
}: SpeakerIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill={color} />
      <Path
        d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </Svg>
  );
}
