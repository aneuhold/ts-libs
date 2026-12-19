import type { WorkoutEquipmentType } from '@aneuhold/core-ts-db-lib';
import { WorkoutEquipmentType_docType } from '@aneuhold/core-ts-db-lib';
import type { RepoListeners } from '../../services/RepoSubscriptionService/types.js';
import type UserRepository from '../common/UserRepository.js';
import WorkoutEquipmentTypeValidator from '../../validators/workout/EquipmentTypeValidator.js';
import WorkoutBaseWithUserIdRepository from './WorkoutBaseWithUserIdRepository.js';

/**
 * The repository that contains {@link WorkoutEquipmentType} documents.
 */
export default class WorkoutEquipmentTypeRepository extends WorkoutBaseWithUserIdRepository<WorkoutEquipmentType> {
  static #singletonInstance?: WorkoutEquipmentTypeRepository;

  private constructor() {
    super(WorkoutEquipmentType_docType, new WorkoutEquipmentTypeValidator());
  }

  static getListenersForUserRepo(): RepoListeners<UserRepository> {
    const equipmentTypeRepo = WorkoutEquipmentTypeRepository.getRepo();
    return {
      deleteOne: async (userId, meta) => {
        await equipmentTypeRepo.deleteAllForUser(userId, meta);
      },
      deleteList: async (userIds, meta) => {
        await equipmentTypeRepo.deleteAllForUsers(userIds, meta);
      }
    };
  }

  /**
   * Gets the singleton instance of the {@link WorkoutEquipmentTypeRepository}.
   */
  public static getRepo(): WorkoutEquipmentTypeRepository {
    if (!WorkoutEquipmentTypeRepository.#singletonInstance) {
      WorkoutEquipmentTypeRepository.#singletonInstance = new WorkoutEquipmentTypeRepository();
    }
    return WorkoutEquipmentTypeRepository.#singletonInstance;
  }

  protected setupSubscribers(): void {}
}
