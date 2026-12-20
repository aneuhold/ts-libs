import type { NonogramKatanaItem } from '@aneuhold/core-ts-db-lib';
import { NonogramKatanaItem_docType } from '@aneuhold/core-ts-db-lib';
import type { RepoListeners } from '../../services/RepoSubscriptionService/types.js';
import type UserRepository from '../common/UserRepository.js';
import DashboardNonogramKatanaItemValidator from '../../validators/dashboard/NonogramKatanaItemValidator.js';
import DashboardBaseWithUserIdRepository from './DashboardBaseWithUserIdRepository.js';

/**
 * The repository that contains {@link NonogramKatanaItem} documents.
 */
export default class DashboardNonogramKatanaItemRepository extends DashboardBaseWithUserIdRepository<NonogramKatanaItem> {
  static #singletonInstance?: DashboardNonogramKatanaItemRepository;

  private constructor() {
    super(NonogramKatanaItem_docType, new DashboardNonogramKatanaItemValidator());
  }

  static getListenersForUserRepo(): RepoListeners<UserRepository> {
    const nonogramKatanaRepo = DashboardNonogramKatanaItemRepository.getRepo();
    return {
      deleteOne: async (userId, meta) => {
        await nonogramKatanaRepo.deleteAllForUser(userId, meta);
      },
      deleteList: async (userIds, meta) => {
        await nonogramKatanaRepo.deleteAllForUsers(userIds, meta);
      }
    };
  }

  /**
   * Gets the singleton instance of the {@link DashboardNonogramKatanaItemRepository}.
   */
  public static getRepo(): DashboardNonogramKatanaItemRepository {
    if (!DashboardNonogramKatanaItemRepository.#singletonInstance) {
      DashboardNonogramKatanaItemRepository.#singletonInstance =
        new DashboardNonogramKatanaItemRepository();
    }
    return DashboardNonogramKatanaItemRepository.#singletonInstance;
  }

  protected setupSubscribers(): void {}
}
