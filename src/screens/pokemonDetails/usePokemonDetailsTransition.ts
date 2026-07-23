import { usePokedexContentFade } from "@Hooks/usePokedexContentFade";
import { usePokeballTransition } from "@Providers/pokeballTransition";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useRef } from "react";
import { BackHandler } from "react-native";

export function usePokemonDetailsTransition() {
  const router = useRouter();
  const isReturningHomeRef = useRef(false);
  const { isTransitioning, shouldAnimatePokedexEntry, startHomeTransition } =
    usePokeballTransition();
  const { animatedContentStyle, fadeIn, fadeOut } = usePokedexContentFade({
    initiallyVisible: false,
  });

  const handleReturnToHome = useCallback(() => {
    if (isReturningHomeRef.current || isTransitioning) {
      return;
    }

    isReturningHomeRef.current = true;

    startHomeTransition(() => {
      if (router.canGoBack()) {
        router.back();
        return;
      }

      router.replace("./");
    });
  }, [isTransitioning, router, startHomeTransition]);

  useEffect(() => {
    fadeIn();
  }, [fadeIn]);

  useEffect(() => {
    if (!shouldAnimatePokedexEntry) {
      return;
    }

    fadeOut();
  }, [fadeOut, shouldAnimatePokedexEntry]);

  useEffect(() => {
    const backSubscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        handleReturnToHome();
        return true;
      },
    );

    return () => backSubscription.remove();
  }, [handleReturnToHome]);

  return {
    animatedContentStyle,
    handleReturnToHome,
  };
}
