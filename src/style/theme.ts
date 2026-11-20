const colors = {
  brand: {
    pokemonYellow: "#FFCB05",
    pokemonBlue: "#2A75BB",
    pokedexRed: "#E3350D",
    pokedexDarkRed: "#B22222",
  },
  background: {
    primary: "#FFFFFF",
    dark: "#000000",
    elevatedDark: "#121212",
    overlay: "rgba(0,0,0,0.75)",
    overlaySoft: "rgba(0,0,0,0.5)",
    detectionLabel: "rgba(227, 53, 13, 0.9)",
  },
  text: {
    primary: "#1F1F1F",
    inverse: "#FFFFFF",
    muted: "#888888",
    subtle: "#AAAAAA",
    disabled: "#808080",
    danger: "#E3350D",
  },
  border: {
    primary: "#E3350D",
    dark: "#B22222",
    muted: "rgba(255,255,255,0.3)",
  },
  state: {
    selected: "#D9D9D9",
    unknown: "#808080",
    danger: "#E3350D",
  },
  statBar: {
    veryLow: "#E3350D",
    belowAverage: "#F5A623",
    good: "#4CAF50",
    excellent: "#2A75BB",
    legendary: "#9B59B6",
  },
  pokemonType: {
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

const fonts = {
  family: {
    regular: "System",
    heading: "System",
    // Loaded in src/app/_layout.tsx via @expo-google-fonts/press-start-2p.
    pixel: "PressStart2P_400Regular",
  },
  size: {
    xs: 11,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 18,
    xxl: 22,
  },
  weight: {
    regular: "400",
    semiBold: "600",
    bold: "700",
  },
} as const;

const spacing = {
  xs: 2,
  sm: 4,
  md: 6,
  lg: 8,
  xl: 10,
  xxl: 12,
  xxxl: 16,
  huge: 20,
  screen: 24,
  cardHorizontal: 32,
  gigantic: 130,
} as const;

const radii = {
  sm: 4,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 24,
} as const;

const theme = {
  colors,
  fonts,
  spacing,
  radii,
} as const;

export type PokemonTypeName = keyof typeof colors.pokemonType;

export function getPokemonTypeColor(typeName?: string): string | null {
  if (!typeName) {
    return null;
  }

  const key = typeName.toLowerCase() as PokemonTypeName;
  return colors.pokemonType[key] ?? null;
}

export default theme;
