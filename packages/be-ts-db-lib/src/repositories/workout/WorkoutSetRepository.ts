import type { WorkoutSet } from '@aneuhold/core-ts-db-lib';
import { WorkoutSet_docType } from '@aneuhold/core-ts-db-lib';
import type { UUID } from 'crypto';
import type { RepoListeners } from '../../services/RepoSubscriptionService/types.js';
import type UserRepository from '../common/UserRepository.js';
import type WorkoutSessionExerciseRepository from './WorkoutSessionExerciseRepository.js';
import type DbOperationMetaData from '../../util/DbOperationMetaData.js';
import WorkoutSetValidator from '../../validators/workout/SetValidator.js';
import WorkoutBaseWithUserIdRepository from './WorkoutBaseWithUserIdRepository.js';

/**
 * The repository that contains {@link WorkoutSet} documents.
 */
export default class WorkoutSetRepository extends WorkoutBaseWithUserIdRepository<WorkoutSet> {
  static #singletonInstance?: WorkoutSetRepository;

  private constructor() {
    super(WorkoutSet_docType, new WorkoutSetValidator());
  }

  static getListenersForUserRepo(): RepoListeners<UserRepository> {
    const setRepo = WorkoutSetRepository.getRepo();
    return {
      deleteOne: async (userId, meta) => {
        await setRepo.deleteAllForUser(userId, meta);
      },
      deleteList: async (userIds, meta) => {
        await setRepo.deleteAllForUsers(userIds, meta);
      }
    };
  }

  static getListenersForSessionExerciseRepo(): RepoListeners<WorkoutSessionExerciseRepository> {
    const setRepo = WorkoutSetRepository.getRepo();
    return {
      deleteOne: async (sessionExerciseId, meta, isHardDelete) => {
        await setRepo.deleteAllForSessionExercise(sessionExerciseId, meta, isHardDelete);
      },
      deleteList: async (sessionExerciseIds, meta, isHardDelete) => {
        await setRepo.deleteAllForSessionExercises(sessionExerciseIds, meta, isHardDelete);
      }
    };
  }

  public static getRepo(): WorkoutSetRepository {
    if (!WorkoutSetRepository.#singletonInstance) {
      WorkoutSetRepository.#singletonInstance = new WorkoutSetRepository();
    }
    return WorkoutSetRepository.#singletonInstance;
  }

  /**
   * Deletes all sets for a specific session exercise.
   *
   * @param sessionExerciseId - The session exercise ID to delete sets for.
   * @param meta - Tracks database operation metadata for a single request.
   * @param isHardDelete - Removes the sets from the collection instead of
   * soft-deleting them.
   */
  async deleteAllForSessionExercise(
    sessionExerciseId: UUID,
    meta?: DbOperationMetaData,
    isHardDelete = false
  ): Promise<void> {
    await this.deleteAllForSessionExercises([sessionExerciseId], meta, isHardDelete);
  }

  /**
   * Deletes all sets for specific session exercises.
   *
   * @param sessionExerciseIds - The session exercise IDs to delete sets for.
   * @param meta - Tracks database operation metadata for a single request.
   * @param isHardDelete - Removes the sets from the collection instead of
   * soft-deleting them.
   */
  async deleteAllForSessionExercises(
    sessionExerciseIds: UUID[],
    meta?: DbOperationMetaData,
    isHardDelete = false
  ): Promise<void> {
    await this.deleteListWithFilter(
      { workoutSessionExerciseId: { $in: sessionExerciseIds } },
      meta,
      isHardDelete
    );
  }

  protected setupSubscribers(): void {}
}
