import type { WorkoutSessionExercise } from '@aneuhold/core-ts-db-lib';
import { WorkoutSessionExercise_docType } from '@aneuhold/core-ts-db-lib';
import type { UUID } from 'crypto';
import type { RepoListeners } from '../../services/RepoSubscriptionService/types.js';
import type WorkoutSessionRepository from './WorkoutSessionRepository.js';
import type UserRepository from '../common/UserRepository.js';
import type DbOperationMetaData from '../../util/DbOperationMetaData.js';
import WorkoutSessionExerciseValidator from '../../validators/workout/SessionExerciseValidator.js';
import WorkoutBaseWithUserIdRepository from './WorkoutBaseWithUserIdRepository.js';
import WorkoutSetRepository from './WorkoutSetRepository.js';

/**
 * The repository that contains {@link WorkoutSessionExercise} documents.
 */
export default class WorkoutSessionExerciseRepository extends WorkoutBaseWithUserIdRepository<WorkoutSessionExercise> {
  static #singletonInstance?: WorkoutSessionExerciseRepository;

  private constructor() {
    super(WorkoutSessionExercise_docType, new WorkoutSessionExerciseValidator());
  }

  static getListenersForUserRepo(): RepoListeners<UserRepository> {
    const sessionExerciseRepo = WorkoutSessionExerciseRepository.getRepo();
    return {
      deleteOne: async (userId, meta) => {
        await sessionExerciseRepo.deleteAllForUser(userId, meta);
      },
      deleteList: async (userIds, meta) => {
        await sessionExerciseRepo.deleteAllForUsers(userIds, meta);
      }
    };
  }

  static getListenersForSessionRepo(): RepoListeners<WorkoutSessionRepository> {
    const sessionExerciseRepo = WorkoutSessionExerciseRepository.getRepo();
    return {
      deleteOne: async (sessionId, meta, isHardDelete) => {
        await sessionExerciseRepo.deleteAllForSession(sessionId, meta, isHardDelete);
      },
      deleteList: async (sessionIds, meta, isHardDelete) => {
        await sessionExerciseRepo.deleteAllForSessions(sessionIds, meta, isHardDelete);
      }
    };
  }

  public static getRepo(): WorkoutSessionExerciseRepository {
    if (!WorkoutSessionExerciseRepository.#singletonInstance) {
      WorkoutSessionExerciseRepository.#singletonInstance = new WorkoutSessionExerciseRepository();
    }
    return WorkoutSessionExerciseRepository.#singletonInstance;
  }

  /**
   * Deletes all session exercises for a specific session.
   *
   * @param sessionId - The session ID to delete session exercises for.
   * @param meta - Tracks database operation metadata for a single request.
   * @param isHardDelete - Removes the session exercises from the collection instead of
   * soft-deleting them.
   */
  async deleteAllForSession(
    sessionId: UUID,
    meta?: DbOperationMetaData,
    isHardDelete = false
  ): Promise<void> {
    await this.deleteAllForSessions([sessionId], meta, isHardDelete);
  }

  /**
   * Deletes all session exercises for specific sessions.
   *
   * @param sessionIds - The session IDs to delete session exercises for.
   * @param meta - Tracks database operation metadata for a single request.
   * @param isHardDelete - Removes the session exercises from the collection instead of
   * soft-deleting them.
   */
  async deleteAllForSessions(
    sessionIds: UUID[],
    meta?: DbOperationMetaData,
    isHardDelete = false
  ): Promise<void> {
    await this.deleteListWithFilter({ workoutSessionId: { $in: sessionIds } }, meta, isHardDelete);
  }

  protected setupSubscribers(): void {
    this.subscribeToChanges(WorkoutSetRepository.getListenersForSessionExerciseRepo());
  }
}
