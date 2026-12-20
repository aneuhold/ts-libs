import type { DashboardUserConfig } from '@aneuhold/core-ts-db-lib';
import { DashboardUserConfig_docType, DashboardUserConfigSchema } from '@aneuhold/core-ts-db-lib';
import type { UUID } from 'crypto';
import type { AnyBulkWriteOperation, BulkWriteResult, UpdateResult } from 'mongodb';
import type { RepoListeners } from '../../services/RepoSubscriptionService/types.js';
import type UserRepository from '../common/UserRepository.js';
import type DbOperationMetaData from '../../util/DbOperationMetaData.js';
import CleanDocument from '../../util/DocumentCleaner.js';
import DashboardUserConfigValidator from '../../validators/dashboard/UserConfigValidator.js';
import DashboardBaseWithUserIdRepository from './DashboardBaseWithUserIdRepository.js';

/**
 * The repository that contains {@link DashboardUserConfig} documents.
 */
export default class DashboardUserConfigRepository extends DashboardBaseWithUserIdRepository<DashboardUserConfig> {
  static #singletonInstance?: DashboardUserConfigRepository;

  /**
   * Private constructor to enforce singleton pattern.
   */
  private constructor() {
    super(DashboardUserConfig_docType, new DashboardUserConfigValidator(), CleanDocument.userId);
  }

  /**
   * Gets the listeners for the user repository.
   *
   * @returns The listeners for the user repository.
   */
  static getListenersForUserRepo(): RepoListeners<UserRepository> {
    const userConfigRepo = DashboardUserConfigRepository.getRepo();
    return {
      deleteOne: async (userId, meta) => {
        await userConfigRepo.deleteConfigAndCleanupCollaborators(userId, meta);
      },
      deleteList: async (userIds, meta) => {
        await userConfigRepo.deleteConfigsAndCleanupCollaborators(userIds, meta);
      },
      insertNew: async (user, meta) => {
        if (user.projectAccess.dashboard) {
          await userConfigRepo.insertNew(
            DashboardUserConfigSchema.parse({ userId: user._id }),
            meta
          );
        }
      },
      insertMany: async (users, meta) => {
        const usersThatNeedConfig = users.filter((user) => user.projectAccess.dashboard);
        await userConfigRepo.insertMany(
          usersThatNeedConfig.map((user) => DashboardUserConfigSchema.parse({ userId: user._id })),
          meta
        );
      }
    };
  }

  /**
   * Gets the singleton instance of the {@link DashboardUserConfigRepository}.
   *
   * @returns The singleton instance.
   */
  public static getRepo(): DashboardUserConfigRepository {
    if (!DashboardUserConfigRepository.#singletonInstance) {
      DashboardUserConfigRepository.#singletonInstance = new DashboardUserConfigRepository();
    }
    return DashboardUserConfigRepository.#singletonInstance;
  }

  /**
   * Inserts a new config for a user. If the user has collaborators, those
   * collaborators will have the current user added to their collaborators list.
   *
   * @param newDoc The new {@link DashboardUserConfig} document to insert.
   * @param meta Tracks database operation metadata for a single request.
   * @returns The inserted document or null if insertion failed.
   */
  override async insertNew(
    newDoc: DashboardUserConfig,
    meta?: DbOperationMetaData
  ): Promise<DashboardUserConfig | null> {
    const result = await super.insertNew(newDoc, meta);
    if (newDoc.collaborators.length > 0) {
      await this.#addToCollaboratorsOfNewConfigs([newDoc]);
    }
    return result;
  }

  /**
   * Inserts a list of new configs for users. If the users have collaborators,
   * those collaborators will have the current user added to their collaborators
   * list.
   *
   * @param newDocs The list of new {@link DashboardUserConfig} documents to insert.
   * @param meta Tracks database operation metadata for a single request.
   * @returns The list of inserted documents.
   */
  override async insertMany(
    newDocs: DashboardUserConfig[],
    meta?: DbOperationMetaData
  ): Promise<DashboardUserConfig[]> {
    const result = await super.insertMany(newDocs, meta);
    await this.#addToCollaboratorsOfNewConfigs(newDocs);
    return result;
  }

  /**
   * Inserts the configs that are not already present. Collaborators of the
   * inserted configs have the config's user added to their collaborators list.
   *
   * @param newDocs The {@link DashboardUserConfig} documents to insert.
   * @param meta Tracks database operation metadata for a single request.
   * @returns Only the inserted documents.
   */
  override async insertManyIfAbsent(
    newDocs: DashboardUserConfig[],
    meta?: DbOperationMetaData
  ): Promise<DashboardUserConfig[]> {
    const result = await super.insertManyIfAbsent(newDocs, meta);
    await this.#addToCollaboratorsOfNewConfigs(result);
    return result;
  }

  /**
   * Updates a user config. If the user has collaborators, those collaborators
   * will have the current user added to their collaborators list.
   *
   * @param updatedDoc The updated {@link DashboardUserConfig} document.
   * @param meta Tracks database operation metadata for a single request.
   * @returns The result of the update operation.
   */
  override async updateOne(
    updatedDoc: Partial<DashboardUserConfig>,
    meta?: DbOperationMetaData
  ): Promise<UpdateResult<DashboardUserConfig>> {
    // Get the config before the update
    const originalDoc = await super.get({ _id: updatedDoc._id });
    const result = await super.updateOne(updatedDoc, meta);
    if (originalDoc) {
      await this.#updateCollaboratorsIfNeeded([{ originalDoc, updatedDoc }]);
    }
    return result;
  }

  /**
   * Updates multiple user configs. If the users have collaborators, those collaborators
   * will have the current user added to their collaborators list.
   *
   * @param updatedDocs The list of updated {@link DashboardUserConfig} documents.
   * @param meta Tracks database operation metadata for a single request.
   * @returns The result of the bulk update operation.
   */
  override async updateMany(
    updatedDocs: Partial<DashboardUserConfig>[],
    meta?: DbOperationMetaData
  ): Promise<BulkWriteResult> {
    const docIds: UUID[] = [];
    updatedDocs.forEach((doc) => {
      if (doc._id) {
        docIds.push(doc._id);
      }
    });
    const originalDocs = await super.getList(docIds);
    const result = await super.updateMany(updatedDocs, meta);
    await this.#updateCollaboratorsIfNeeded(
      originalDocs.map((originalDoc, index) => ({
        originalDoc,
        updatedDoc: updatedDocs[index]
      }))
    );
    return result;
  }

  /**
   * Gets the config for a given user.
   *
   * @param userId The ID of the user to get the config for.
   * @returns The user config or null if not found.
   */
  async getForUser(userId: UUID): Promise<DashboardUserConfig | null> {
    const collection = await this.getCollection();
    const result = await collection.findOne(this.getFilterWithDefault({ userId }));
    return result;
  }

  /**
   * Deletes a user config and removes the user from collaborators lists.
   *
   * @param userId - The user ID to delete config for.
   * @param meta - Tracks database operation metadata for a single request.
   */
  async deleteConfigAndCleanupCollaborators(
    userId: UUID,
    meta?: DbOperationMetaData
  ): Promise<void> {
    await this.deleteConfigsAndCleanupCollaborators([userId], meta);
  }

  /**
   * Deletes user configs and removes the users from collaborators lists.
   *
   * @param userIds - The user IDs to delete configs for.
   * @param meta - Tracks database operation metadata for a single request.
   */
  async deleteConfigsAndCleanupCollaborators(
    userIds: UUID[],
    meta?: DbOperationMetaData
  ): Promise<void> {
    const collection = await this.getCollection();

    await Promise.all([
      // Delete the configs
      this.deleteAllForUsers(userIds, meta),
      // Remove users from collaborators lists
      collection.updateMany(
        { collaborators: { $in: userIds }, docType: DashboardUserConfig_docType },
        { $pull: { collaborators: { $in: userIds } } }
      )
    ]);
  }

  protected setupSubscribers(): void {}

  /**
   * Adds the user of each new config to the collaborators list of every
   * collaborator on that config.
   *
   * @param newDocs The newly inserted {@link DashboardUserConfig} documents.
   */
  async #addToCollaboratorsOfNewConfigs(newDocs: DashboardUserConfig[]) {
    // Simulate having no collaborators originally.
    await this.#updateCollaboratorsIfNeeded(
      newDocs.map((doc) => ({
        originalDoc: DashboardUserConfigSchema.parse({ userId: doc.userId }),
        updatedDoc: doc
      }))
    );
  }

  /**
   * Updates the user configs for the collaborators of the provided user
   * configs.
   *
   * If a collaborator is removed from a user config, the collaborator will
   * have the user removed from their collaborators list.
   *
   * If a collaborator is added to a user config, the collaborator will have
   * the user added to their collaborators list.
   *
   * @param docSets The array of document sets containing original and updated documents.
   */
  async #updateCollaboratorsIfNeeded(
    docSets: Array<{
      originalDoc: DashboardUserConfig;
      updatedDoc: Partial<DashboardUserConfig>;
    }>
  ) {
    const bulkOps: AnyBulkWriteOperation<DashboardUserConfig>[] = [];
    // For each set of documents
    docSets.forEach((docSet) => {
      const originalCollaborators = docSet.originalDoc.collaborators;
      const updatedCollaborators = docSet.updatedDoc.collaborators;
      if (
        updatedCollaborators &&
        !this.uuidArraysAreEqual(originalCollaborators, updatedCollaborators)
      ) {
        // For each original collaborator, if they are not in the updated list,
        // remove the user from their collaborators list
        originalCollaborators.forEach((collaboratorId) => {
          if (!updatedCollaborators.includes(collaboratorId)) {
            bulkOps.push({
              updateOne: {
                filter: { userId: collaboratorId, docType: DashboardUserConfig_docType },
                update: { $pull: { collaborators: docSet.originalDoc.userId } }
              }
            });
          }
        });
        // For each updated collaborator, if they are not in the original list,
        // add the user to their collaborators list
        updatedCollaborators.forEach((collaboratorId) => {
          if (!originalCollaborators.includes(collaboratorId)) {
            bulkOps.push({
              updateOne: {
                filter: { userId: collaboratorId, docType: DashboardUserConfig_docType },
                update: {
                  $addToSet: { collaborators: docSet.originalDoc.userId }
                }
              }
            });
          }
        });
      }
    });
    if (bulkOps.length !== 0) {
      const collection = await this.getCollection();
      await collection.bulkWrite(bulkOps);
    }
  }
}
