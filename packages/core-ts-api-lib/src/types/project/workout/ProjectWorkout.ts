import type {
  WorkoutEquipmentType,
  WorkoutExercise,
  WorkoutExerciseCalibration,
  WorkoutExerciseCTO,
  WorkoutMesocycle,
  WorkoutMicrocycle,
  WorkoutMuscleGroup,
  WorkoutMuscleGroupVolumeCTO,
  WorkoutSession,
  WorkoutSessionExercise,
  WorkoutSet,
  WorkoutUserConfig
} from '@aneuhold/core-ts-db-lib';
import type { UUID } from 'crypto';

/**
 * Base options for getting documents in the workout project.
 */
export interface ProjectWorkoutPrimaryEndpointGetOptionsBase {
  /**
   * Get all documents of this type if true. Takes precedence over other options.
   */
  all?: boolean;
  /**
   * When set, only documents whose `lastUpdatedDate` is later than this date
   * are returned, soft-deleted documents included.
   */
  updatedAfter?: Date;
}

/**
 * Options for interacting with the workout app via the primary endpoint.
 */
export interface ProjectWorkoutPrimaryEndpointOptions {
  get?: {
    /**
     * Get mesocycles.
     */
    mesocycles?: ProjectWorkoutPrimaryEndpointGetOptionsBase;
    /**
     * Get microcycles.
     */
    microcycles?: ProjectWorkoutPrimaryEndpointGetOptionsBase;
    /**
     * Get sessions.
     */
    sessions?: ProjectWorkoutPrimaryEndpointGetOptionsBase;
    /**
     * Get session exercises.
     */
    sessionExercises?: ProjectWorkoutPrimaryEndpointGetOptionsBase;
    /**
     * Get sets.
     */
    sets?: ProjectWorkoutPrimaryEndpointGetOptionsBase;
    /**
     * Get exercises.
     */
    exercises?: ProjectWorkoutPrimaryEndpointGetOptionsBase;
    /**
     * Get exercise calibrations.
     */
    exerciseCalibrations?: ProjectWorkoutPrimaryEndpointGetOptionsBase;
    /**
     * Get muscle groups.
     */
    muscleGroups?: ProjectWorkoutPrimaryEndpointGetOptionsBase;
    /**
     * Get equipment types.
     */
    equipmentTypes?: ProjectWorkoutPrimaryEndpointGetOptionsBase;
    /**
     * Get the requesting user's workout config.
     */
    userConfig?: boolean;
    /**
     * Get exercise CTOs (bundled exercise + equipment + calibration + set data).
     */
    exerciseCTOs?: ProjectWorkoutPrimaryEndpointGetOptionsBase;
    /**
     * Get muscle group volume CTOs (bundled muscle group + mesocycle history).
     */
    muscleGroupVolumeCTOs?: ProjectWorkoutPrimaryEndpointGetOptionsBase;
  };
  insert?: {
    /**
     * Mesocycles to be inserted.
     */
    mesocycles?: WorkoutMesocycle[];
    /**
     * Microcycles to be inserted.
     */
    microcycles?: WorkoutMicrocycle[];
    /**
     * Sessions to be inserted.
     */
    sessions?: WorkoutSession[];
    /**
     * Session exercises to be inserted.
     */
    sessionExercises?: WorkoutSessionExercise[];
    /**
     * Sets to be inserted.
     */
    sets?: WorkoutSet[];
    /**
     * Exercises to be inserted.
     */
    exercises?: WorkoutExercise[];
    /**
     * Exercise calibrations to be inserted.
     */
    exerciseCalibrations?: WorkoutExerciseCalibration[];
    /**
     * Muscle groups to be inserted.
     */
    muscleGroups?: WorkoutMuscleGroup[];
    /**
     * Equipment types to be inserted.
     */
    equipmentTypes?: WorkoutEquipmentType[];
  };
  update?: {
    /**
     * Mesocycles to be updated.
     */
    mesocycles?: WorkoutMesocycle[];
    /**
     * Microcycles to be updated.
     */
    microcycles?: WorkoutMicrocycle[];
    /**
     * Sessions to be updated.
     */
    sessions?: WorkoutSession[];
    /**
     * Session exercises to be updated.
     */
    sessionExercises?: WorkoutSessionExercise[];
    /**
     * Sets to be updated.
     */
    sets?: WorkoutSet[];
    /**
     * Exercises to be updated.
     */
    exercises?: WorkoutExercise[];
    /**
     * Exercise calibrations to be updated.
     */
    exerciseCalibrations?: WorkoutExerciseCalibration[];
    /**
     * Muscle groups to be updated.
     */
    muscleGroups?: WorkoutMuscleGroup[];
    /**
     * Equipment types to be updated.
     */
    equipmentTypes?: WorkoutEquipmentType[];
    /**
     * The requesting user's workout config to be updated.
     */
    userConfig?: WorkoutUserConfig;
  };
  delete?: {
    /**
     * IDs of mesocycles to be deleted.
     */
    mesocycles?: UUID[];
    /**
     * IDs of microcycles to be deleted.
     */
    microcycles?: UUID[];
    /**
     * IDs of sessions to be deleted.
     */
    sessions?: UUID[];
    /**
     * IDs of session exercises to be deleted.
     */
    sessionExercises?: UUID[];
    /**
     * IDs of sets to be deleted.
     */
    sets?: UUID[];
    /**
     * IDs of exercises to be deleted.
     */
    exercises?: UUID[];
    /**
     * IDs of exercise calibrations to be deleted.
     */
    exerciseCalibrations?: UUID[];
    /**
     * IDs of muscle groups to be deleted.
     */
    muscleGroups?: UUID[];
    /**
     * IDs of equipment types to be deleted.
     */
    equipmentTypes?: UUID[];
  };
}

/**
 * Represents the input to the workout app primary endpoint.
 */
export interface ProjectWorkoutPrimaryInput {
  options: ProjectWorkoutPrimaryEndpointOptions;
  socketId?: string;
}

/**
 * Represents the output of the workout app primary endpoint.
 */
export interface ProjectWorkoutPrimaryOutput {
  /**
   * The server time up to which the documents in this response are current.
   */
  syncDate: Date;
  mesocycles?: WorkoutMesocycle[];
  microcycles?: WorkoutMicrocycle[];
  sessions?: WorkoutSession[];
  sessionExercises?: WorkoutSessionExercise[];
  sets?: WorkoutSet[];
  exercises?: WorkoutExercise[];
  exerciseCalibrations?: WorkoutExerciseCalibration[];
  muscleGroups?: WorkoutMuscleGroup[];
  equipmentTypes?: WorkoutEquipmentType[];
  userConfig?: WorkoutUserConfig;
  exerciseCTOs?: WorkoutExerciseCTO[];
  muscleGroupVolumeCTOs?: WorkoutMuscleGroupVolumeCTO[];
}
