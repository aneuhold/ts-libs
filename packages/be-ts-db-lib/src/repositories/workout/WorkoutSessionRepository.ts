import type { WorkoutSession } from '@aneuhold/core-ts-db-lib';
import { WorkoutSession_docType } from '@aneuhold/core-ts-db-lib';
import type { UUID } from 'crypto';
import type { RepoListeners } from '../../services/RepoSubscriptionService/types.js';
import type WorkoutMicrocycleRepository from './WorkoutMicrocycleRepository.js';
import type UserRepository from '../common/UserRepository.js';
import type DbOperationMetaData from '../../util/DbOperationMetaData.js';
import WorkoutSessionValidator from '../../validators/workout/SessionValidator.js';
import WorkoutBaseWithUserIdRepository from './WorkoutBaseWithUserIdRepository.js';
import WorkoutSessionExerciseRepository from './WorkoutSessionExerciseRepository.js';

/**
 * The repository that contains {@link WorkoutSession} documents.
 */
export default class WorkoutSessionRepository extends WorkoutBaseWithUserIdRepository<WorkoutSession> {
  static #singletonInstance?: WorkoutSessionRepository;

  private constructor() {
    super(WorkoutSession_docType, new WorkoutSessionValidator());
  }

  static getListenersForUserRepo(): RepoListeners<UserRepository> {
    const sessionRepo = WorkoutSessionRepository.getRepo();
    return {
      deleteOne: async (userId, meta) => {
        await sessionRepo.deleteAllForUser(userId, meta);
      },
      deleteList: async (userIds, meta) => {
        await sessionRepo.deleteAllForUsers(userIds, meta);
      }
    };
  }

  static getListenersForMicrocycleRepo(): RepoListeners<WorkoutMicrocycleRepository> {
    const sessionRepo = WorkoutSessionRepository.getRepo();
    return {
      deleteOne: async (microcycleId, meta, isHardDelete) => {
        await sessionRepo.deleteAllForMicrocycle(microcycleId, meta, isHardDelete);
      },
      deleteList: async (microcycleIds, meta, isHardDelete) => {
        await sessionRepo.deleteAllForMicrocycles(microcycleIds, meta, isHardDelete);
      }
    };
  }

  public static getRepo(): WorkoutSessionRepository {
    if (!WorkoutSessionRepository.#singletonInstance) {
      WorkoutSessionRepository.#singletonInstance = new WorkoutSessionRepository();
    }
    return WorkoutSessionRepository.#singletonInstance;
  }

  /**
   * Deletes all sessions for a specific microcycle.
   *
   * @param microcycleId - The microcycle ID to delete sessions for.
   * @param meta - Tracks database operation metadata for a single request.
   * @param isHardDelete - Removes the sessions from the collection instead of
   * soft-deleting them.
   */
  async deleteAllForMicrocycle(
    microcycleId: UUID,
    meta?: DbOperationMetaData,
    isHardDelete = false
  ): Promise<void> {
    await this.deleteAllForMicrocycles([microcycleId], meta, isHardDelete);
  }

  /**
   * Deletes all sessions for specific microcycles.
   *
   * @param microcycleIds - The microcycle IDs to delete sessions for.
   * @param meta - Tracks database operation metadata for a single request.
   * @param isHardDelete - Removes the sessions from the collection instead of
   * soft-deleting them.
   */
  async deleteAllForMicrocycles(
    microcycleIds: UUID[],
    meta?: DbOperationMetaData,
    isHardDelete = false
  ): Promise<void> {
    await this.deleteListWithFilter(
      { workoutMicrocycleId: { $in: microcycleIds } },
      meta,
      isHardDelete
    );
  }

  protected setupSubscribers(): void {
    this.subscribeToChanges(WorkoutSessionExerciseRepository.getListenersForSessionRepo());
  }
}
