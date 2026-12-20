import type { NonogramKatanaUpgrade } from '@aneuhold/core-ts-db-lib';
import { NonogramKatanaUpgrade_docType } from '@aneuhold/core-ts-db-lib';
import type { RepoListeners } from '../../services/RepoSubscriptionService/types.js';
import type UserRepository from '../common/UserRepository.js';
import DashboardNonogramKatanaUpgradeValidator from '../../validators/dashboard/NonogramKatanaUpgradeValidator.js';
import DashboardBaseWithUserIdRepository from './DashboardBaseWithUserIdRepository.js';

/**
 * The repository that contains {@link NonogramKatanaUpgrade} documents.
 */
export default class DashboardNonogramKatanaUpgradeRepository extends DashboardBaseWithUserIdRepository<NonogramKatanaUpgrade> {
  static #singletonInstance: DashboardNonogramKatanaUpgradeRepository | undefined;

  private constructor() {
    super(NonogramKatanaUpgrade_docType, new DashboardNonogramKatanaUpgradeValidator());
  }

  static getListenersForUserRepo(): RepoListeners<UserRepository> {
    const upgradeRepo = DashboardNonogramKatanaUpgradeRepository.getRepo();
    return {
      deleteOne: async (userId, meta) => {
        await upgradeRepo.deleteAllForUser(userId, meta);
      },
      deleteList: async (userIds, meta) => {
        await upgradeRepo.deleteAllForUsers(userIds, meta);
      }
    };
  }

  /**
   * Gets the singleton instance of the {@link DashboardNonogramKatanaUpgradeRepository}.
   */
  public static getRepo(): DashboardNonogramKatanaUpgradeRepository {
    if (!DashboardNonogramKatanaUpgradeRepository.#singletonInstance) {
      DashboardNonogramKatanaUpgradeRepository.#singletonInstance =
        new DashboardNonogramKatanaUpgradeRepository();
    }
    return DashboardNonogramKatanaUpgradeRepository.#singletonInstance;
  }

  protected setupSubscribers(): void {}
}
