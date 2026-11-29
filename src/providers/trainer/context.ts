import type { TrainerProfile } from "@Types/trainer";
import { createContext, useContext } from "react";

export type TrainerContextValue = {
  /** Null until the trainer finishes onboarding. */
  trainer: TrainerProfile | null;
  isReady: boolean;
  createTrainer: (name: string, avatarId: number) => Promise<void>;
};

export const TrainerContext = createContext<TrainerContextValue | null>(null);

export function useTrainer() {
  const context = useContext(TrainerContext);

  if (!context) {
    throw new Error("useTrainer must be used within TrainerProvider");
  }

  return context;
}
