export type EvolutionNode = {
  id: number;
  name: string;
  evolvesTo: EvolutionNode[];
};

type NamedResource = {
  name: string;
  url: string;
};

export type EvolutionChainLink = {
  species: NamedResource;
  evolves_to: EvolutionChainLink[];
};

export type EvolutionChainResponse = {
  id: number;
  chain: EvolutionChainLink;
};
