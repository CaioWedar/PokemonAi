import type { Capture } from "@Types/capture";
import AsyncStorage from "@react-native-async-storage/async-storage";

const CAPTURES_KEY = "@pokedexai/captures";
// Before captures had dates the app stored a plain list of ids here.
const LEGACY_IDS_KEY = "@pokedexai/recognized-pokemon-ids";

function isCapture(value: unknown): value is Capture {
  if (typeof value !== "object" || value == null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.pokeApiId === "number" &&
    (item.capturedAt === null || typeof item.capturedAt === "string")
  );
}

async function readJson(key: string): Promise<unknown> {
  const raw = await AsyncStorage.getItem(key);
  return raw == null ? null : JSON.parse(raw);
}

/** Moves the old id list to the capture format (with no dates) once. */
async function migrateLegacyIds(): Promise<Capture[]> {
  const legacy = await readJson(LEGACY_IDS_KEY);
  if (!Array.isArray(legacy)) return [];

  const captures = legacy
    .filter((id): id is number => typeof id === "number")
    .map((pokeApiId) => ({ pokeApiId, capturedAt: null }));

  await saveCaptures(captures);
  await AsyncStorage.removeItem(LEGACY_IDS_KEY);
  return captures;
}

export async function loadCaptures(): Promise<Capture[]> {
  try {
    const stored = await readJson(CAPTURES_KEY);
    if (Array.isArray(stored)) {
      return stored.filter(isCapture);
    }
    return await migrateLegacyIds();
  } catch {
    return [];
  }
}

export async function saveCaptures(captures: Capture[]): Promise<void> {
  await AsyncStorage.setItem(CAPTURES_KEY, JSON.stringify(captures));
}
