import theme from "@Style/theme";
import Svg, { Circle, Rect, Text } from "react-native-svg";

type PokedexLogoProps = {
  width?: number | string;
  height?: number | string;
};

const INK = theme.colors.text.primary;
const RED = theme.colors.brand.pokedexRed;
const RED_DARK = theme.colors.brand.pokedexDarkRed;
const YELLOW = theme.colors.brand.pokemonYellow;
const BLUE = theme.colors.brand.pokemonBlue;
const GREEN = theme.colors.statBar.good;
const WHITE = theme.colors.background.primary;
const PIXEL = theme.fonts.family.pixel;

const VIEW_WIDTH = 224;
const VIEW_HEIGHT = 72;

/**
 * "Device" logo (option A in the Figma "Logo explorations" board): a tiny
 * Pokédex — red shell, blue lens, three LEDs — next to the pixel wordmark
 * with a hard ink offset and an "AI.SCAN" LCD strip.
 *
 * `textLength` pins each word's width so the layout holds even if the pixel
 * font hasn't loaded and the system font is used instead.
 */
export default function PokedexLogo({
  height = 48,
  width = (Number(height) * VIEW_WIDTH) / VIEW_HEIGHT,
}: PokedexLogoProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      accessibilityRole="image"
      accessibilityLabel="Pokédex AI"
    >
      {/* Device: hard shadow, shell, lens, LEDs, speaker */}
      <Rect x={4} y={6} width={64} height={64} rx={14} fill={INK} />
      <Rect
        x={1.75}
        y={3.75}
        width={60.5}
        height={60.5}
        rx={12.25}
        fill={RED}
        stroke={INK}
        strokeWidth={3.5}
      />
      <Circle
        cx={26}
        cy={28}
        r={16.25}
        fill={WHITE}
        stroke={INK}
        strokeWidth={3.5}
      />
      <Circle
        cx={26}
        cy={28}
        r={10.5}
        fill={BLUE}
        stroke={INK}
        strokeWidth={3}
      />
      <Circle cx={21.5} cy={23.5} r={3.5} fill={WHITE} />
      <Circle
        cx={52.5}
        cy={14.5}
        r={3.5}
        fill={RED_DARK}
        stroke={INK}
        strokeWidth={2}
      />
      <Circle
        cx={52.5}
        cy={26.5}
        r={3.5}
        fill={YELLOW}
        stroke={INK}
        strokeWidth={2}
      />
      <Circle
        cx={52.5}
        cy={38.5}
        r={3.5}
        fill={GREEN}
        stroke={INK}
        strokeWidth={2}
      />
      <Rect
        x={13}
        y={53}
        width={38}
        height={6}
        rx={3}
        fill={RED_DARK}
        stroke={INK}
        strokeWidth={2}
      />

      {/* Wordmark with hard ink offset */}
      <Text
        x={80}
        y={34}
        fontFamily={PIXEL}
        fontSize={20}
        fill={INK}
        textLength={140}
        lengthAdjust="spacingAndGlyphs"
      >
        POKEDEX
      </Text>
      <Text
        x={78}
        y={32}
        fontFamily={PIXEL}
        fontSize={20}
        fill={RED}
        textLength={140}
        lengthAdjust="spacingAndGlyphs"
      >
        POKEDEX
      </Text>

      {/* LCD strip */}
      <Rect x={78} y={40} width={86} height={26} rx={6} fill={INK} />
      <Text
        x={85}
        y={58}
        fontFamily={PIXEL}
        fontSize={10}
        fill={GREEN}
        textLength={70}
        lengthAdjust="spacingAndGlyphs"
      >
        AI.SCAN
      </Text>
    </Svg>
  );
}
