import theme from "@Style/theme";
import Svg, { Path } from "react-native-svg";

type EvolutionArrowProps = {
  width?: number;
  color?: string;
};

const VIEW_WIDTH = 28;
const VIEW_HEIGHT = 20;

/** Chunky right arrow with an ink outline, in the logo's flat style. */
export default function EvolutionArrow({
  width = VIEW_WIDTH,
  color = theme.color.brand.red,
}: EvolutionArrowProps) {
  return (
    <Svg
      width={width}
      height={(width * VIEW_HEIGHT) / VIEW_WIDTH}
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
    >
      <Path
        d="M2 7H14.5V2.5L25.5 10L14.5 17.5V13H2Z"
        fill={color}
        stroke={theme.color.ink}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </Svg>
  );
}
