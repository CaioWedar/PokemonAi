import { createContext, useContext } from "react";

export type PokeballTransitionContextValue = {
  startPokedexTransition: (onComplete: () => void) => void;
  startHomeTransition: (onComplete: () => void) => void;
  shouldAnimatePokedexEntry: boolean;
  finishPokedexEntry: () => void;
  isTransitioning: boolean;
};

export const PokeballTransitionContext =
  createContext<PokeballTransitionContextValue | null>(null);

export function usePokeballTransition() {
  const context = useContext(PokeballTransitionContext);

  if (!context) {
    throw new Error(
      "usePokeballTransition must be used within PokeballTransitionProvider",
    );
  }

  return context;
}
