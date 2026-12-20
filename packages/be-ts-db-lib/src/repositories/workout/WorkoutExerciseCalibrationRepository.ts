import type { WorkoutExerciseCalibration } from '@aneuhold/core-ts-db-lib';
import { WorkoutExerciseCalibration_docType } from '@aneuhold/core-ts-db-lib';
import type { UUID } from 'crypto';
import type { RepoListeners } from '../../services/RepoSubscriptionService/types.js';
import type UserRepository from '../common/UserRepository.js';
import type WorkoutExerciseRepository from './WorkoutExerciseRepository.js';
import type DbOperationMetaData from '../../util/DbOperationMetaData.js';
import WorkoutExerciseCalibrationValidator from '../../validators/workout/ExerciseCalibrationValidator.js';
import WorkoutBaseWithUserIdRepository from './WorkoutBaseWithUserIdRepository.js';

/**
 * The repository that contains {@link WorkoutExerciseCalibration} documents.
 */
export default class WorkoutExerciseCalibrationRepository extends WorkoutBaseWithUserIdRepository<WorkoutExerciseCalibration> {
  static #singletonInstance?: WorkoutExerciseCalibrationRepository;

  private constructor() {
    super(WorkoutExerciseCalibration_docType, new WorkoutExerciseCalibrationValidator());
  }

  static getListenersForUserRepo(): RepoListeners<UserRepository> {
    const calibrationRepo = WorkoutExerciseCalibrationRepository.getRepo();
    return {
      deleteOne: async (userId, meta) => {
        await calibrationRepo.deleteAllForUser(userId, meta);
      },
      deleteList: async (userIds, meta) => {
        await calibrationRepo.deleteAllForUsers(userIds, meta);
      }
    };
  }

  static getListenersForExerciseRepo(): RepoListeners<WorkoutExerciseRepository> {
    const calibrationRepo = WorkoutExerciseCalibrationRepository.getRepo();
    return {
      deleteOne: async (exerciseId, meta, isHardDelete) => {
        await calibrationRepo.deleteAllForExercise(exerciseId, meta, isHardDelete);
      },
      deleteList: async (exerciseIds, meta, isHardDelete) => {
        await calibrationRepo.deleteAllForExercises(exerciseIds, meta, isHardDelete);
      }
    };
  }

  public static getRepo(): WorkoutExerciseCalibrationRepository {
    if (!WorkoutExerciseCalibrationRepository.#singletonInstance) {
      WorkoutExerciseCalibrationRepository.#singletonInstance =
        new WorkoutExerciseCalibrationRepository();
    }
    return WorkoutExerciseCalibrationRepository.#singletonInstance;
  }

  /**
   * Deletes all calibrations for a specific exercise.
   *
   * @param exerciseId - The exercise ID to delete calibrations for.
   * @param meta - Tracks database operation metadata for a single request.
   * @param isHardDelete - Removes the calibrations from the collection instead of
   * soft-deleting them.
   */
  async deleteAllForExercise(
    exerciseId: UUID,
    meta?: DbOperationMetaData,
    isHardDelete = false
  ): Promise<void> {
    await this.deleteAllForExercises([exerciseId], meta, isHardDelete);
  }

  /**
   * Deletes all calibrations for specific exercises.
   *
   * @param exerciseIds - The exercise IDs to delete calibrations for.
   * @param meta - Tracks database operation metadata for a single request.
   * @param isHardDelete - Removes the calibrations from the collection instead of
   * soft-deleting them.
   */
  async deleteAllForExercises(
    exerciseIds: UUID[],
    meta?: DbOperationMetaData,
    isHardDelete = false
  ): Promise<void> {
    await this.deleteListWithFilter(
      { workoutExerciseId: { $in: exerciseIds } },
      meta,
      isHardDelete
    );
  }

  protected setupSubscribers(): void {}
}
