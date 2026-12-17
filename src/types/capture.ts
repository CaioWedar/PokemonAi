export type Capture = {
  pokeApiId: number;
  // Null for captures saved before dates were stored.
  capturedAt: string | null;
};
