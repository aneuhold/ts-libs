import type { WorkoutMicrocycle } from '@aneuhold/core-ts-db-lib';
import { WorkoutMicrocycle_docType } from '@aneuhold/core-ts-db-lib';
import type { UUID } from 'crypto';
import type { RepoListeners } from '../../services/RepoSubscriptionService/types.js';
import type UserRepository from '../common/UserRepository.js';
import type WorkoutMesocycleRepository from './WorkoutMesocycleRepository.js';
import type DbOperationMetaData from '../../util/DbOperationMetaData.js';
import WorkoutMicrocycleValidator from '../../validators/workout/MicrocycleValidator.js';
import WorkoutBaseWithUserIdRepository from './WorkoutBaseWithUserIdRepository.js';
import WorkoutSessionRepository from './WorkoutSessionRepository.js';

/**
 * The repository that contains {@link WorkoutMicrocycle} documents.
 */
export default class WorkoutMicrocycleRepository extends WorkoutBaseWithUserIdRepository<WorkoutMicrocycle> {
  static #singletonInstance?: WorkoutMicrocycleRepository;

  private constructor() {
    super(WorkoutMicrocycle_docType, new WorkoutMicrocycleValidator());
  }

  static getListenersForUserRepo(): RepoListeners<UserRepository> {
    const microcycleRepo = WorkoutMicrocycleRepository.getRepo();
    return {
      deleteOne: async (userId, meta) => {
        await microcycleRepo.deleteAllForUser(userId, meta);
      },
      deleteList: async (userIds, meta) => {
        await microcycleRepo.deleteAllForUsers(userIds, meta);
      }
    };
  }

  static getListenersForMesocycleRepo(): RepoListeners<WorkoutMesocycleRepository> {
    const microcycleRepo = WorkoutMicrocycleRepository.getRepo();
    return {
      deleteOne: async (mesocycleId, meta, isHardDelete) => {
        await microcycleRepo.deleteAllForMesocycle(mesocycleId, meta, isHardDelete);
      },
      deleteList: async (mesocycleIds, meta, isHardDelete) => {
        await microcycleRepo.deleteAllForMesocycles(mesocycleIds, meta, isHardDelete);
      }
    };
  }

  public static getRepo(): WorkoutMicrocycleRepository {
    if (!WorkoutMicrocycleRepository.#singletonInstance) {
      WorkoutMicrocycleRepository.#singletonInstance = new WorkoutMicrocycleRepository();
    }
    return WorkoutMicrocycleRepository.#singletonInstance;
  }

  /**
   * Deletes all microcycles for a specific mesocycle.
   *
   * @param mesocycleId - The mesocycle ID to delete microcycles for.
   * @param meta - Tracks database operation metadata for a single request.
   * @param isHardDelete - Removes the microcycles from the collection instead of
   * soft-deleting them.
   */
  async deleteAllForMesocycle(
    mesocycleId: UUID,
    meta?: DbOperationMetaData,
    isHardDelete = false
  ): Promise<void> {
    await this.deleteAllForMesocycles([mesocycleId], meta, isHardDelete);
  }

  /**
   * Deletes all microcycles for specific mesocycles.
   *
   * @param mesocycleIds - The mesocycle IDs to delete microcycles for.
   * @param meta - Tracks database operation metadata for a single request.
   * @param isHardDelete - Removes the microcycles from the collection instead of
   * soft-deleting them.
   */
  async deleteAllForMesocycles(
    mesocycleIds: UUID[],
    meta?: DbOperationMetaData,
    isHardDelete = false
  ): Promise<void> {
    await this.deleteListWithFilter(
      { workoutMesocycleId: { $in: mesocycleIds } },
      meta,
      isHardDelete
    );
  }

  protected setupSubscribers(): void {
    this.subscribeToChanges(WorkoutSessionRepository.getListenersForMicrocycleRepo());
  }
}
