import type { UUID } from 'crypto';

/** An exercise eligible to receive additional sets during SFR-based distribution. */
export type SetAdditionCandidate = {
  exerciseId: UUID;
  sfr: number;
  muscleGroupIndex: number;
  previousSetCount: number;
};
