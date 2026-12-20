import type { WorkoutMesocycle } from '@aneuhold/core-ts-db-lib';
import { WorkoutMesocycle_docType } from '@aneuhold/core-ts-db-lib';
import type { RepoListeners } from '../../services/RepoSubscriptionService/types.js';
import type UserRepository from '../common/UserRepository.js';
import WorkoutMesocycleValidator from '../../validators/workout/MesocycleValidator.js';
import WorkoutBaseWithUserIdRepository from './WorkoutBaseWithUserIdRepository.js';
import WorkoutMicrocycleRepository from './WorkoutMicrocycleRepository.js';

/**
 * The repository that contains {@link WorkoutMesocycle} documents.
 */
export default class WorkoutMesocycleRepository extends WorkoutBaseWithUserIdRepository<WorkoutMesocycle> {
  static #singletonInstance?: WorkoutMesocycleRepository;

  private constructor() {
    super(WorkoutMesocycle_docType, new WorkoutMesocycleValidator());
  }

  static getListenersForUserRepo(): RepoListeners<UserRepository> {
    const mesocycleRepo = WorkoutMesocycleRepository.getRepo();
    return {
      deleteOne: async (userId, meta) => {
        await mesocycleRepo.deleteAllForUser(userId, meta);
      },
      deleteList: async (userIds, meta) => {
        await mesocycleRepo.deleteAllForUsers(userIds, meta);
      }
    };
  }

  public static getRepo(): WorkoutMesocycleRepository {
    if (!WorkoutMesocycleRepository.#singletonInstance) {
      WorkoutMesocycleRepository.#singletonInstance = new WorkoutMesocycleRepository();
    }
    return WorkoutMesocycleRepository.#singletonInstance;
  }

  protected setupSubscribers(): void {
    this.subscribeToChanges(WorkoutMicrocycleRepository.getListenersForMesocycleRepo());
  }
}
