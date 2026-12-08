// Mirrors the Figma variables (docs/design-system.md). The only file allowed
// to contain raw color values.
import type { TextStyle } from "react-native";

const color = {
  brand: {
    red: "#E3350D",
    redDark: "#B22222",
    yellow: "#FFCB05",
    blue: "#2A75BB",
  },
  ink: "#1F1F1F",
  transparent: "transparent",
  surface: {
    base: "#FFFFFF",
    muted: "#F5F5F5",
    selected: "#EEEEEE",
  },
  border: {
    subtle: "#E0E0E0",
  },
  text: {
    primary: "#1F1F1F",
    secondary: "#5F5F5F",
    muted: "#8A8A8A",
    inverse: "#FFFFFF",
  },
  status: {
    success: "#4CAF50",
    warning: "#F5A623",
    danger: "#E3350D",
  },
  overlay: {
    strong: "rgba(0,0,0,0.75)",
    soft: "rgba(0,0,0,0.5)",
  },
  stat: {
    veryLow: "#E3350D",
    belowAverage: "#F5A623",
    good: "#4CAF50",
    excellent: "#2A75BB",
    legendary: "#9B59B6",
  },
  camera: {
    background: "#000000",
    panel: "#121212",
    textSubtle: "#AAAAAA",
    borderMuted: "rgba(255,255,255,0.3)",
    detectionLabel: "rgba(227,53,13,0.9)",
  },
  type: {
    normal: "#A8A878",
    fighting: "#C03028",
    flying: "#A890F0",
    poison: "#A040A0",
    ground: "#E0C068",
    rock: "#B8A038",
    bug: "#A8B820",
    ghost: "#705898",
    steel: "#B8B8D0",
    fire: "#F08030",
    water: "#6890F0",
    grass: "#78C850",
    electric: "#F8D030",
    psychic: "#F85888",
    ice: "#98D8D8",
    dragon: "#7038F8",
    dark: "#705848",
    fairy: "#EE99AC",
  },
} as const;

const space = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
} as const;

const radius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  pill: 999,
} as const;

const border = {
  width: {
    thin: 1.5,
    default: 2.5,
    thick: 3.5,
  },
} as const;

const motion = {
  fast: 220,
  base: 450,
  slow: 600,
  transition: 900,
} as const;

const fontFamily = {
  pixel: "PressStart2P_400Regular",
  system: undefined, // platform default (Roboto / SF Pro)
} as const;

function textStyle(
  family: string | undefined,
  fontSize: number,
  lineHeight: number,
  fontWeight: TextStyle["fontWeight"],
): TextStyle {
  return { fontFamily: family, fontSize, lineHeight, fontWeight };
}

const typography = {
  family: fontFamily,
  pixel: {
    display: textStyle(fontFamily.pixel, 16, 24, "400"),
    title: textStyle(fontFamily.pixel, 12, 18, "400"),
    number: textStyle(fontFamily.pixel, 10, 14, "400"),
  },
  system: {
    heading: textStyle(fontFamily.system, 20, 26, "700"),
    body: textStyle(fontFamily.system, 16, 22, "400"),
    label: textStyle(fontFamily.system, 14, 18, "600"),
    caption: textStyle(fontFamily.system, 12, 16, "400"),
  },
} as const;

const theme = {
  color,
  space,
  radius,
  border,
  motion,
  typography,
} as const;

export type PokemonTypeName = keyof typeof color.type;

const LIGHT_TYPES: readonly PokemonTypeName[] = [
  "electric",
  "ice",
  "ground",
  "steel",
  "normal",
  "fairy",
];

function toTypeName(typeName?: string): PokemonTypeName | null {
  if (!typeName) return null;
  const key = typeName.toLowerCase();
  return key in color.type ? (key as PokemonTypeName) : null;
}

export function getPokemonTypeColor(typeName?: string): string | null {
  const key = toTypeName(typeName);
  return key ? color.type[key] : null;
}

export function getTypeTextColor(typeName?: string): string {
  const key = toTypeName(typeName);
  return key && LIGHT_TYPES.includes(key) ? color.ink : color.text.inverse;
}

export default theme;
