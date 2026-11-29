/** A Pokémon recognized with the camera. */
export type Capture = {
  pokeApiId: number;
  /** ISO date. Null for captures made before dates were stored. */
  capturedAt: string | null;
};
