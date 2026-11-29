import {
  MODEL_RECOGNIZABLE_POKEMON_IDS,
  POKEDEX_LIST,
  type PokedexPokemon,
} from "@Constants/pokemon";
import {
  loadCaptures,
  saveCaptures,
} from "@Services/storage/recognizedPokemonStorage";
import type { Capture } from "@Types/capture";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { RecognizedPokemonContext } from "./context";

type RecognizedPokemonProviderProps = {
  children: ReactNode;
};

function buildPokedexList(recognizedIds: Set<number>): PokedexPokemon[] {
  return POKEDEX_LIST.map((pokemon) => {
    const unlockedByRecognition = recognizedIds.has(pokemon.pokeApiId);
    const startsKnown = !MODEL_RECOGNIZABLE_POKEMON_IDS.has(pokemon.pokeApiId);

    return {
      ...pokemon,
      isPokemonKnown: startsKnown || unlockedByRecognition,
      isDiscovered: unlockedByRecognition,
    };
  });
}

// Newest first; undated (migrated) captures go last.
function sortNewestFirst(captures: Capture[]): Capture[] {
  return [...captures].sort((a, b) =>
    (b.capturedAt ?? "").localeCompare(a.capturedAt ?? ""),
  );
}

export default function RecognizedPokemonProvider({
  children,
}: RecognizedPokemonProviderProps) {
  const [captures, setCaptures] = useState<Capture[]>([]);
  const [isReady, setIsReady] = useState(false);
  const capturesRef = useRef(captures);
  capturesRef.current = captures;

  useEffect(() => {
    let cancelled = false;

    loadCaptures().then((stored) => {
      if (!cancelled) {
        setCaptures(sortNewestFirst(stored));
        setIsReady(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const recognizedIds = useMemo(
    () => new Set(captures.map((capture) => capture.pokeApiId)),
    [captures],
  );

  const markPokemonRecognized = useCallback(async (pokeApiId: number) => {
    const current = capturesRef.current;
    if (current.some((capture) => capture.pokeApiId === pokeApiId)) {
      return;
    }

    const next = [
      { pokeApiId, capturedAt: new Date().toISOString() },
      ...current,
    ];
    capturesRef.current = next;
    setCaptures(next);
    await saveCaptures(next);
  }, []);

  const isPokemonKnown = useCallback(
    (pokeApiId: number) =>
      !MODEL_RECOGNIZABLE_POKEMON_IDS.has(pokeApiId) ||
      recognizedIds.has(pokeApiId),
    [recognizedIds],
  );

  const getCapture = useCallback(
    (pokeApiId: number) =>
      captures.find((capture) => capture.pokeApiId === pokeApiId),
    [captures],
  );

  const pokedexList = useMemo(
    () => buildPokedexList(recognizedIds),
    [recognizedIds],
  );

  const contextValue = useMemo(
    () => ({
      pokedexList,
      captures,
      isReady,
      markPokemonRecognized,
      isPokemonKnown,
      getCapture,
    }),
    [
      captures,
      getCapture,
      isPokemonKnown,
      isReady,
      markPokemonRecognized,
      pokedexList,
    ],
  );

  return (
    <RecognizedPokemonContext.Provider value={contextValue}>
      {children}
    </RecognizedPokemonContext.Provider>
  );
}
