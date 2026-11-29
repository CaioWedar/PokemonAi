export type TrainerProfile = {
  name: string;
  /** PokeAPI id of the Pokémon picked as avatar. */
  avatarId: number;
  /** 5-digit trainer ID, like the one on the games' trainer card. */
  trainerId: string;
  /** ISO date of when the profile was created. */
  startedAt: string;
};
