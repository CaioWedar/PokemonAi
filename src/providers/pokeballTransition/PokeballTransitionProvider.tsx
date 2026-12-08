import PokeballLayer from "@Components/PokeballLayer";
import { POKEDEX_TRANSITION_DURATION } from "@Constants/animation";
import { usePathname } from "expo-router";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { View } from "react-native";
import {
  Easing,
  runOnJS,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { PokeballTransitionContext } from "./context";
import styles from "./styles";

type PokeballTransitionProviderProps = {
  children: ReactNode;
};

export default function PokeballTransitionProvider({
  children,
}: PokeballTransitionProviderProps) {
  const pathname = usePathname();
  const progress = useSharedValue(pathname === "/details" ? 1 : 0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [shouldAnimatePokedexEntry, setShouldAnimatePokedexEntry] =
    useState(false);

  useEffect(() => {
    if (isTransitioning) {
      return;
    }

    progress.set(pathname === "/details" ? 1 : 0);
  }, [isTransitioning, pathname, progress]);

  const startPokedexTransition = useCallback(
    (onComplete: () => void) => {
      setIsTransitioning(true);
      setShouldAnimatePokedexEntry(false);

      progress.set(
        withTiming(
          1,
          {
            duration: POKEDEX_TRANSITION_DURATION,
            easing: Easing.out(Easing.cubic),
          },
          (finished) => {
            if (finished) {
              runOnJS(setIsTransitioning)(false);
              runOnJS(onComplete)();
            }
          },
        ),
      );
    },
    [progress],
  );

  const startHomeTransition = useCallback(
    (onComplete: () => void) => {
      setIsTransitioning(true);
      setShouldAnimatePokedexEntry(true);

      progress.set(
        withTiming(
          0,
          {
            duration: POKEDEX_TRANSITION_DURATION,
            easing: Easing.out(Easing.cubic),
          },
          (finished) => {
            if (finished) {
              runOnJS(setIsTransitioning)(false);
              runOnJS(onComplete)();
            }
          },
        ),
      );
    },
    [progress],
  );

  const finishPokedexEntry = useCallback(() => {
    setShouldAnimatePokedexEntry(false);
  }, []);

  const contextValue = useMemo(
    () => ({
      startPokedexTransition,
      startHomeTransition,
      shouldAnimatePokedexEntry,
      finishPokedexEntry,
      isTransitioning,
    }),
    [
      finishPokedexEntry,
      isTransitioning,
      shouldAnimatePokedexEntry,
      startHomeTransition,
      startPokedexTransition,
    ],
  );

  const shouldShowPokeball =
    pathname === "/" ||
    pathname === "/details" ||
    pathname === "/trainer" ||
    isTransitioning;

  return (
    <PokeballTransitionContext.Provider value={contextValue}>
      <View style={styles.container}>
        <PokeballLayer progress={progress} isVisible={shouldShowPokeball} />
        <View style={styles.content}>{children}</View>
      </View>
    </PokeballTransitionContext.Provider>
  );
}
