export type EvolutionMethod =
  | { kind: "level"; level: number }
  | { kind: "item"; item: string }
  | { kind: "trade" }
  | { kind: "friendship" }
  | { kind: "other" };

export type EvolutionNode = {
  id: number;
  name: string;
  method: EvolutionMethod | null;
  evolvesTo: EvolutionNode[];
};

type NamedResource = {
  name: string;
  url: string;
};

export type EvolutionApiDetail = {
  trigger: NamedResource;
  min_level: number | null;
  item: NamedResource | null;
  min_happiness: number | null;
};

export type EvolutionChainLink = {
  species: NamedResource;
  evolution_details: EvolutionApiDetail[];
  evolves_to: EvolutionChainLink[];
};

export type EvolutionChainResponse = {
  id: number;
  chain: EvolutionChainLink;
};
