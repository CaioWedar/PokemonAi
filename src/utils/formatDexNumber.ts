/** 25 → "#025" */
export function formatDexNumber(pokeApiId: number): string {
  return `#${String(pokeApiId).padStart(3, "0")}`;
}
