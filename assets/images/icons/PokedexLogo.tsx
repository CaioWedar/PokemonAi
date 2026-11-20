import theme from "@Style/theme";
import Svg, { Circle, G, Path, Rect, Text } from "react-native-svg";

interface PokedexLogoProps {
  width?: number | string;
  height?: number | string;
}

const OUTLINE = theme.colors.text.primary;
const RED = theme.colors.brand.pokedexRed;
const WHITE = theme.colors.background.primary;

/**
 * Flat "Pokédex AI" wordmark matching the app's outlined Pokéball/camera icons.
 * `textLength` pins the word width so it never collides with the "AI" badge,
 * whatever system font the device renders.
 */
export default function PokedexLogo({
  width = 220,
  height = 48,
}: PokedexLogoProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 230 50"
      accessibilityRole="image"
      accessibilityLabel="Pokédex AI"
    >
      <G stroke={OUTLINE} strokeWidth={3.5} strokeLinejoin="round">
        <Path d="M7 25 A18 18 0 0 1 43 25 Z" fill={RED} />
        <Path d="M7 25 A18 18 0 0 0 43 25 Z" fill={WHITE} />
        <Circle cx={25} cy={25} r={6} fill={WHITE} />
      </G>
      <Text
        x={52}
        y={34}
        fontSize={25}
        fontWeight="900"
        fill={OUTLINE}
        textLength={120}
        lengthAdjust="spacingAndGlyphs"
      >
        Pokédex
      </Text>
      <Rect
        x={180}
        y={10}
        width={46}
        height={30}
        rx={9}
        fill={RED}
        stroke={OUTLINE}
        strokeWidth={3.5}
      />
      <Text
        x={203}
        y={32}
        textAnchor="middle"
        fontSize={19}
        fontWeight="900"
        fill={WHITE}
      >
        AI
      </Text>
    </Svg>
  );
}
