import type { TrainerProfile } from "@Types/trainer";
import AsyncStorage from "@react-native-async-storage/async-storage";

const TRAINER_KEY = "@pokedexai/trainer";

function isTrainerProfile(value: unknown): value is TrainerProfile {
  if (typeof value !== "object" || value == null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.name === "string" &&
    typeof item.avatarId === "number" &&
    typeof item.trainerId === "string" &&
    typeof item.startedAt === "string"
  );
}

export async function loadTrainer(): Promise<TrainerProfile | null> {
  try {
    const raw = await AsyncStorage.getItem(TRAINER_KEY);
    if (raw == null) return null;
    const parsed: unknown = JSON.parse(raw);
    return isTrainerProfile(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export async function saveTrainer(profile: TrainerProfile): Promise<void> {
  await AsyncStorage.setItem(TRAINER_KEY, JSON.stringify(profile));
}
