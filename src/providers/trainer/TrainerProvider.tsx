import { loadTrainer, saveTrainer } from "@Services/storage/trainerStorage";
import type { TrainerProfile } from "@Types/trainer";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import { TrainerContext } from "./context";

type TrainerProviderProps = {
  children: ReactNode;
};

function generateTrainerId() {
  return String(Math.floor(Math.random() * 100000)).padStart(5, "0");
}

/** Local trainer profile (no backend yet): name, avatar, ID, start date. */
export default function TrainerProvider({ children }: TrainerProviderProps) {
  const [trainer, setTrainer] = useState<TrainerProfile | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    loadTrainer().then((stored) => {
      if (!cancelled) {
        setTrainer(stored);
        setIsReady(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const createTrainer = useCallback(async (name: string, avatarId: number) => {
    const profile: TrainerProfile = {
      name: name.trim(),
      avatarId,
      trainerId: generateTrainerId(),
      startedAt: new Date().toISOString(),
    };

    setTrainer(profile);
    await saveTrainer(profile);
  }, []);

  const value = useMemo(
    () => ({ trainer, isReady, createTrainer }),
    [createTrainer, isReady, trainer],
  );

  return (
    <TrainerContext.Provider value={value}>{children}</TrainerContext.Provider>
  );
}
