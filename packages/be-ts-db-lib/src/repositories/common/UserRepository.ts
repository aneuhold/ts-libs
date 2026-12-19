import type { User, UserCTO } from '@aneuhold/core-ts-db-lib';
import type { UUID } from 'crypto';
import UserValidator from '../../validators/common/UserValidator.js';
import BaseRepository from '../BaseRepository.js';
import DashboardNonogramKatanaItemRepository from '../dashboard/DashboardNonogramKatanaItemRepository.js';
import DashboardNonogramKatanaUpgradeRepository from '../dashboard/DashboardNonogramKatanaUpgradeRepository.js';
import DashboardTaskRepository from '../dashboard/DashboardTaskRepository.js';
import DashboardUserConfigRepository from '../dashboard/DashboardUserConfigRepository.js';
import WorkoutEquipmentTypeRepository from '../workout/WorkoutEquipmentTypeRepository.js';
import WorkoutExerciseCalibrationRepository from '../workout/WorkoutExerciseCalibrationRepository.js';
import WorkoutExerciseRepository from '../workout/WorkoutExerciseRepository.js';
import WorkoutMesocycleRepository from '../workout/WorkoutMesocycleRepository.js';
import WorkoutMicrocycleRepository from '../workout/WorkoutMicrocycleRepository.js';
import WorkoutMuscleGroupRepository from '../workout/WorkoutMuscleGroupRepository.js';
import WorkoutSessionExerciseRepository from '../workout/WorkoutSessionExerciseRepository.js';
import WorkoutSessionRepository from '../workout/WorkoutSessionRepository.js';
import WorkoutSetRepository from '../workout/WorkoutSetRepository.js';
import WorkoutUserConfigRepository from '../workout/WorkoutUserConfigRepository.js';
/**
 * The repository that contains {@link User} documents.
 */
export default class UserRepository extends BaseRepository<User> {
  static #COLLECTION_NAME = 'users';

  static #singletonInstance: UserRepository | undefined;

  private constructor() {
    super(UserRepository.#COLLECTION_NAME, new UserValidator());
  }

  /**
   * Gets the singleton instance of the {@link UserRepository}.
   */
  static getRepo(): UserRepository {
    if (!UserRepository.#singletonInstance) {
      UserRepository.#singletonInstance = new UserRepository();
    }
    return UserRepository.#singletonInstance;
  }

  async getUserCTOByUsername(userName: string): Promise<UserCTO | null> {
    const user = await this.get({ userName });
    if (user) {
      return {
        userName: user.userName,
        _id: user._id
      };
    }
    return null;
  }

  /**
   * Finds a user that has a refresh token with the given SHA-256 hash.
   *
   * @param tokenHash - The SHA-256 hash of the refresh token.
   */
  async getUserByRefreshTokenHash(tokenHash: string): Promise<User | null> {
    const collection = await this.getCollection();
    const result = await collection.findOne({
      'auth.refreshTokenHashes.tokenHash': tokenHash
    });
    return result;
  }

  async getUserCTOsByIds(userIds: UUID[]): Promise<UserCTO[]> {
    const users = await this.getList(userIds);
    return users.map((user) => ({
      userName: user.userName,
      _id: user._id
    }));
  }

  protected setupSubscribers(): void {
    this.subscribeToChanges(DashboardUserConfigRepository.getListenersForUserRepo());
    this.subscribeToChanges(DashboardTaskRepository.getListenersForUserRepo());
    this.subscribeToChanges(DashboardNonogramKatanaItemRepository.getListenersForUserRepo());
    this.subscribeToChanges(DashboardNonogramKatanaUpgradeRepository.getListenersForUserRepo());
    this.subscribeToChanges(WorkoutMuscleGroupRepository.getListenersForUserRepo());
    this.subscribeToChanges(WorkoutEquipmentTypeRepository.getListenersForUserRepo());
    this.subscribeToChanges(WorkoutExerciseRepository.getListenersForUserRepo());
    this.subscribeToChanges(WorkoutExerciseCalibrationRepository.getListenersForUserRepo());
    this.subscribeToChanges(WorkoutMesocycleRepository.getListenersForUserRepo());
    this.subscribeToChanges(WorkoutMicrocycleRepository.getListenersForUserRepo());
    this.subscribeToChanges(WorkoutSessionRepository.getListenersForUserRepo());
    this.subscribeToChanges(WorkoutSessionExerciseRepository.getListenersForUserRepo());
    this.subscribeToChanges(WorkoutSetRepository.getListenersForUserRepo());
    this.subscribeToChanges(WorkoutUserConfigRepository.getListenersForUserRepo());
  }
}
