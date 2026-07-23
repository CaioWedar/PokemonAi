import Svg, { Path } from "react-native-svg";

interface ArrowLeftProps {
  width?: number | string;
  height?: number | string;
  color?: string;
  className?: string;
}

export default function ArrowLeft({
  width = 24,
  height = 24,
  color = "#0D2C6C",
  className = "",
}: ArrowLeftProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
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
