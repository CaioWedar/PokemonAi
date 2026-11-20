import theme from "@Style/theme";
import Svg, { Path } from "react-native-svg";

type ArrowLeftProps = {
  width?: number | string;
  height?: number | string;
  color?: string;
};

export default function ArrowLeft({
  width = 24,
  height = 24,
  color = theme.colors.text.primary,
}: ArrowLeftProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Path
        d="M15 6L9 12L15 18"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
