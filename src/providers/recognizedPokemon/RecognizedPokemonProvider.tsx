import {
  MODEL_RECOGNIZABLE_POKEMON_IDS,
  POKEDEX_LIST,
  type PokedexPokemon,
} from "@Constants/pokemon";
import {
  loadRecognizedIds,
  saveRecognizedIds,
} from "@Services/storage/recognizedPokemonStorage";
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

export default function RecognizedPokemonProvider({
  children,
}: RecognizedPokemonProviderProps) {
  const [recognizedIds, setRecognizedIds] = useState<Set<number>>(new Set());
  const [isReady, setIsReady] = useState(false);
  const recognizedIdsRef = useRef(recognizedIds);
  recognizedIdsRef.current = recognizedIds;

  useEffect(() => {
    let cancelled = false;

    async function hydrate() {
      const ids = await loadRecognizedIds();

      if (!cancelled) {
        setRecognizedIds(new Set(ids));
        setIsReady(true);
      }
    }

    hydrate();

    return () => {
      cancelled = true;
    };
  }, []);

  const markPokemonRecognized = useCallback(async (pokeApiId: number) => {
    if (recognizedIdsRef.current.has(pokeApiId)) {
      return;
    }

    const next = new Set(recognizedIdsRef.current);
    next.add(pokeApiId);
    recognizedIdsRef.current = next;
    setRecognizedIds(next);
    await saveRecognizedIds([...next]);
  }, []);

  const isPokemonKnown = useCallback(
    (pokeApiId: number) => {
      if (!MODEL_RECOGNIZABLE_POKEMON_IDS.has(pokeApiId)) {
        return true;
      }

      return recognizedIds.has(pokeApiId);
    },
    [recognizedIds],
  );

  const pokedexList = useMemo(
    () => buildPokedexList(recognizedIds),
    [recognizedIds],
  );

  const contextValue = useMemo(
    () => ({
      pokedexList,
      isReady,
      markPokemonRecognized,
      isPokemonKnown,
    }),
    [isPokemonKnown, isReady, markPokemonRecognized, pokedexList],
  );

  return (
    <RecognizedPokemonContext.Provider value={contextValue}>
      {children}
    </RecognizedPokemonContext.Provider>
  );
}
