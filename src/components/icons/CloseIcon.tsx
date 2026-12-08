import theme from "@Style/theme";
import Svg, { Path } from "react-native-svg";

type CloseIconProps = {
  size?: number;
  color?: string;
};

export default function CloseIcon({
  size = 24,
  color = theme.color.ink,
}: CloseIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6 6L18 18M18 6L6 18"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
      />
    </Svg>
  );
}
