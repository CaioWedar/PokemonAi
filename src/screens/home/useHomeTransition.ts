import type { PokedexPokemon } from "@Constants/pokemon";
import { usePokedexContentFade } from "@Hooks/usePokedexContentFade";
import { usePokeballTransition } from "@Providers/pokeballTransition";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useRef } from "react";

export function useHomeTransition(isCardSelected: PokedexPokemon | null) {
  const router = useRouter();
  const isLeavingToDetailsRef = useRef(false);
  const {
    finishPokedexEntry,
    shouldAnimatePokedexEntry,
    startPokedexTransition,
  } = usePokeballTransition();
  const { animatedContentStyle, fadeIn, fadeOut, showImmediately } =
    usePokedexContentFade({
      initiallyVisible: !shouldAnimatePokedexEntry,
    });

  const handleOpenDetails = useCallback(() => {
    if (isLeavingToDetailsRef.current || !isCardSelected) {
      return;
    }

    isLeavingToDetailsRef.current = true;
    fadeOut();

    startPokedexTransition(() => {
      router.push({
        pathname: "/details",
        params: { id: String(isCardSelected.pokeApiId) },
      });
    });
  }, [fadeOut, isCardSelected, router, startPokedexTransition]);

  useFocusEffect(
    useCallback(() => {
      if (shouldAnimatePokedexEntry) {
        isLeavingToDetailsRef.current = false;
        fadeIn({ onFinished: finishPokedexEntry });
        return;
      }

      if (isLeavingToDetailsRef.current) {
        return;
      }

      showImmediately();
    }, [
      fadeIn,
      finishPokedexEntry,
      shouldAnimatePokedexEntry,
      showImmediately,
    ]),
  );

  return {
    animatedContentStyle,
    handleOpenDetails,
  };
}
