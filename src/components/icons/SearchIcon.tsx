import theme from "@Style/theme";
import Svg, { Circle, Path } from "react-native-svg";

type SearchIconProps = {
  size?: number;
  color?: string;
};

export default function SearchIcon({
  size = 20,
  color = theme.color.text.muted,
}: SearchIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={10.5} cy={10.5} r={6.5} stroke={color} strokeWidth={2.5} />
      <Path
        d="M15.5 15.5L20.5 20.5"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
      />
    </Svg>
  );
}
