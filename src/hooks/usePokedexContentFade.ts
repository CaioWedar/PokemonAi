import {
  POKEDEX_ENTRY_DELAY,
  POKEDEX_ENTRY_DURATION,
  POKEDEX_EXIT_DURATION,
} from "@Constants/animation";
import { useCallback } from "react";
import {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";

type UsePokedexContentFadeOptions = {
  initiallyVisible?: boolean;
};

type FadeInOptions = {
  onFinished?: () => void;
};

export function usePokedexContentFade({
  initiallyVisible = false,
}: UsePokedexContentFadeOptions = {}) {
  const contentOpacity = useSharedValue(initiallyVisible ? 1 : 0);
  const contentTranslateY = useSharedValue(initiallyVisible ? 0 : 24);

  const animatedContentStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
    transform: [{ translateY: contentTranslateY.value }],
  }));

  const fadeIn = useCallback(
    (options?: FadeInOptions) => {
      const onFinished = options?.onFinished;

      contentOpacity.value = withDelay(
        POKEDEX_ENTRY_DELAY,
        withTiming(1, { duration: POKEDEX_ENTRY_DURATION }, (finished) => {
          if (finished && onFinished) {
            runOnJS(onFinished)();
          }
        }),
      );
      contentTranslateY.value = withDelay(
        POKEDEX_ENTRY_DELAY,
        withTiming(0, { duration: POKEDEX_ENTRY_DURATION }),
      );
    },
    [contentOpacity, contentTranslateY],
  );

  const fadeOut = useCallback(() => {
    contentOpacity.value = withTiming(0, { duration: POKEDEX_EXIT_DURATION });
    contentTranslateY.value = withTiming(24, {
      duration: POKEDEX_EXIT_DURATION,
    });
  }, [contentOpacity, contentTranslateY]);

  const showImmediately = useCallback(() => {
    contentOpacity.value = 1;
    contentTranslateY.value = 0;
  }, [contentOpacity, contentTranslateY]);

  return {
    contentOpacity,
    contentTranslateY,
    animatedContentStyle,
    fadeIn,
    fadeOut,
    showImmediately,
  };
}
