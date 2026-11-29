const SPRITES_BASE_URL =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites";
const API_BASE_URL = "https://pokeapi.co/api/v2";

const GEN5_ICON_BASE_URL = `${SPRITES_BASE_URL}/pokemon/versions/generation-v/icons`;
const GEN5_ANIMATED_SPRITE_BASE_URL = `${SPRITES_BASE_URL}/pokemon/versions/generation-v/black-white/animated`;

const ITEM_SPRITE_BASE_URL = `${SPRITES_BASE_URL}/items`;

export const UNKNOWN_POKEMON_SPRITE_URL = `${SPRITES_BASE_URL}/pokemon/0.png`;

export function getGen5IconUrl(pokeApiId: number): string {
  return `${GEN5_ICON_BASE_URL}/${pokeApiId}.png`;
}

export function getGen5AnimatedSpriteUrl(pokeApiId: number): string {
  return `${GEN5_ANIMATED_SPRITE_BASE_URL}/${pokeApiId}.gif`;
}

export function getPokemonApiUrl(pokeApiId: number): string {
  return `${API_BASE_URL}/pokemon/${pokeApiId}`;
}

export function getPokemonSpeciesApiUrl(pokeApiId: number): string {
  return `${API_BASE_URL}/pokemon-species/${pokeApiId}`;
}

/** Item icon, e.g. "thunder-stone". */
export function getItemSpriteUrl(itemName: string): string {
  return `${ITEM_SPRITE_BASE_URL}/${itemName}.png`;
}

/** Default front sprite (96 px), used for trainer avatars. */
export function getPokemonSpriteUrl(pokeApiId: number): string {
  return `${SPRITES_BASE_URL}/pokemon/${pokeApiId}.png`;
}
