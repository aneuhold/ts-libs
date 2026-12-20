import type { BaseDocument, BaseDocumentWithAuditDates } from '@aneuhold/core-ts-db-lib';
import type { UUID } from 'crypto';
import type { BulkWriteResult, DeleteResult, Filter, UpdateResult } from 'mongodb';
import type { RepoSubscribers } from '../services/RepoSubscriptionService/types.js';
import type DbOperationMetaData from '../util/DbOperationMetaData.js';
import CleanDocument from '../util/DocumentCleaner.js';
import type IValidator from '../validators/BaseValidator.js';
import BaseRepository from './BaseRepository.js';

/**
 * A repository for documents that extend {@link BaseDocumentWithAuditDates}.
 *
 * - Inserts and updates set `lastUpdatedDate` to the server's time.
 * - Updates never change `createdDate`.
 * - Deletes are soft deletes that set `deletedDate`. The getters leave out
 *   soft-deleted documents, except
 *   {@link BaseRepositoryWithAuditDates.getListWithFilterIncludingDeleted}.
 *
 * @template TBaseType - The type of the documents in the collection.
 */
export default abstract class BaseRepositoryWithAuditDates<
  TBaseType extends BaseDocument & BaseDocumentWithAuditDates
> extends BaseRepository<TBaseType> {
  declare protected subscribers: RepoSubscribers<BaseRepositoryWithAuditDates<TBaseType>>;

  /**
   * Constructs a new repository for documents with audit dates.
   *
   * @param collectionName - The name of the collection.
   * @param validator - The validator for the document type.
   * @param defaultFilter - The default filter to apply to queries. Soft-deleted
   * documents are left out on top of it.
   * @param defaultUpdateCleaner - A function to clean update objects before sending to the DB.
   */
  constructor(
    collectionName: string,
    validator: IValidator<TBaseType>,
    defaultFilter?: Filter<TBaseType>,
    defaultUpdateCleaner?: (doc: Partial<TBaseType>) => Partial<TBaseType>
  ) {
    const updateCleaner = (doc: Partial<TBaseType>) =>
      CleanDocument.deletedDate(
        CleanDocument.createdDate(defaultUpdateCleaner ? defaultUpdateCleaner(doc) : doc)
      );
    super(collectionName, validator, defaultFilter, updateCleaner);
  }

  /**
   * Gets a list of documents matching the given filter, soft-deleted
   * documents included.
   *
   * @param filter - The filter to apply.
   */
  async getListWithFilterIncludingDeleted(filter: Filter<TBaseType>): Promise<TBaseType[]> {
    const collection = await this.getCollection();
    return collection.find<TBaseType>(this.getFilterIncludingDeleted(filter)).toArray();
  }

  override async insertNew(
    newDoc: TBaseType,
    meta?: DbOperationMetaData
  ): Promise<TBaseType | null> {
    this.#setLastUpdatedDateToNow([newDoc]);
    return super.insertNew(newDoc, meta);
  }

  override async insertMany(
    newDocs: TBaseType[],
    meta?: DbOperationMetaData
  ): Promise<TBaseType[]> {
    this.#setLastUpdatedDateToNow(newDocs);
    return super.insertMany(newDocs, meta);
  }

  /**
   * Inserts the documents whose `_id` is not already in this repository. A
   * soft-deleted document counts as present, so its ID is skipped.
   *
   * @param newDocs - The documents to insert.
   * @param meta - Tracks database operation metadata for a single request.
   */
  override async insertManyIfAbsent(
    newDocs: TBaseType[],
    meta?: DbOperationMetaData
  ): Promise<TBaseType[]> {
    if (newDocs.length === 0) {
      return [];
    }
    this.#setLastUpdatedDateToNow(newDocs);
    const idFilter: Filter<BaseDocument> = { _id: { $in: newDocs.map((doc) => doc._id) } };
    const existingDocs = await this.getListWithFilterIncludingDeleted(idFilter);
    const softDeletedDocIds = new Set(
      existingDocs.filter((doc) => doc.deletedDate).map((doc) => doc._id)
    );
    const newDocsWithoutSoftDeleted = newDocs.filter((doc) => !softDeletedDocIds.has(doc._id));
    return super.insertManyIfAbsent(newDocsWithoutSoftDeleted, meta);
  }

  override async updateOne(
    updatedDoc: Partial<TBaseType>,
    meta?: DbOperationMetaData
  ): Promise<UpdateResult> {
    this.#setLastUpdatedDateToNow([updatedDoc]);
    return super.updateOne(updatedDoc, meta);
  }

  override async updateMany(
    updatedDocs: Partial<TBaseType>[],
    meta?: DbOperationMetaData
  ): Promise<BulkWriteResult> {
    this.#setLastUpdatedDateToNow(updatedDocs);
    return super.updateMany(updatedDocs, meta);
  }

  /**
   * Deletes a document by its ID, after running the delete subscribers with
   * the same arguments. By default this soft-deletes the document.
   *
   * @param docId - The ID of the document to delete.
   * @param meta - Tracks database operation metadata for a single request.
   * @param isHardDelete - Removes the document from the collection instead of
   * soft-deleting it.
   */
  override async deleteOne(
    docId: UUID,
    meta?: DbOperationMetaData,
    isHardDelete = false
  ): Promise<DeleteResult> {
    await Promise.all(
      this.subscribers.deleteOne.map((subscriber) => subscriber(docId, meta, isHardDelete))
    );
    return isHardDelete ? this.#hardDelete([docId]) : this.#softDelete([docId]);
  }

  /**
   * Deletes multiple documents by their IDs, after running the delete
   * subscribers with the same arguments. By default this soft-deletes the
   * documents.
   *
   * @param docIds - The IDs of the documents to delete.
   * @param meta - Tracks database operation metadata for a single request.
   * @param isHardDelete - Removes the documents from the collection instead
   * of soft-deleting them.
   */
  override async deleteList(
    docIds: UUID[],
    meta?: DbOperationMetaData,
    isHardDelete = false
  ): Promise<DeleteResult> {
    await Promise.all(
      this.subscribers.deleteList.map((subscriber) => subscriber(docIds, meta, isHardDelete))
    );
    return isHardDelete ? this.#hardDelete(docIds) : this.#softDelete(docIds);
  }

  /**
   * Hard-deletes every document in this repository, soft-deleted ones
   * included. This should not be used except for testing purposes.
   */
  override async deleteAll(): Promise<DeleteResult> {
    const collection = await this.getCollection();
    return collection.deleteMany(this.getFilterIncludingDeleted({}));
  }

  /**
   * Deletes the documents matching the given filter with
   * {@link BaseRepositoryWithAuditDates.deleteList}. A hard delete also
   * removes matching documents that are already soft-deleted.
   *
   * @param filter - The filter to apply.
   * @param meta - Tracks database operation metadata for a single request.
   * @param isHardDelete - Removes the documents from the collection instead
   * of soft-deleting them.
   */
  protected async deleteListWithFilter(
    filter: Filter<TBaseType>,
    meta?: DbOperationMetaData,
    isHardDelete = false
  ): Promise<DeleteResult> {
    const docs = isHardDelete
      ? await this.getListWithFilterIncludingDeleted(filter)
      : await this.getListWithFilter(filter);
    if (docs.length === 0) {
      return { acknowledged: true, deletedCount: 0 };
    }
    return this.deleteList(
      docs.map((doc) => doc._id),
      meta,
      isHardDelete
    );
  }

  /**
   * Gets the given filter combined with the default filter, which for this repository, leaves out
   * soft-deleted documents.
   *
   * @param filter - The filter to apply.
   */
  protected override getFilterWithDefault(filter: Filter<TBaseType> = {}): Filter<TBaseType> {
    return { ...super.getFilterWithDefault(filter), deletedDate: null };
  }

  /**
   * Gets the given filter combined with the default filter, including soft-deleted docs.
   *
   * @param filter - The filter to apply.
   */
  protected getFilterIncludingDeleted(filter: Filter<TBaseType>): Filter<TBaseType> {
    return super.getFilterWithDefault(filter);
  }

  /**
   * Removes the documents with the given IDs from the collection,
   * soft-deleted ones included.
   *
   * @param docIds - The IDs of the documents to remove.
   */
  async #hardDelete(docIds: UUID[]): Promise<DeleteResult> {
    const collection = await this.getCollection();
    const idFilter: Filter<BaseDocument> = { _id: { $in: docIds } };
    return collection.deleteMany(this.getFilterIncludingDeleted(idFilter));
  }

  /**
   * Soft-deletes the documents with the given IDs by setting `deletedDate`
   * and `lastUpdatedDate` to now. Documents that are already soft-deleted
   * are left unchanged, so their expiry is not pushed back.
   *
   * @param docIds - The IDs of the documents to soft-delete.
   */
  async #softDelete(docIds: UUID[]): Promise<DeleteResult> {
    const collection = await this.getCollection();
    const now = new Date();
    const softDeleteFields: Partial<TBaseType> = {};
    softDeleteFields.deletedDate = now;
    softDeleteFields.lastUpdatedDate = now;
    const idFilter: Filter<BaseDocument> = { _id: { $in: docIds } };
    const result = await collection.updateMany(this.getFilterWithDefault(idFilter), {
      $set: softDeleteFields
    });
    return { acknowledged: result.acknowledged, deletedCount: result.modifiedCount };
  }

  /**
   * Sets `lastUpdatedDate` to the server's current time on each document. This is necessary because
   * the client could have sent a wrong time for the updated date, but we also want it to reflect
   * the server's current time whenever it makes its way to the repository. This allows for
   * diffs between changes to work cross-clients.
   *
   * @param docs - The documents to update in place.
   */
  #setLastUpdatedDateToNow(docs: Partial<TBaseType>[]): void {
    const now = new Date();
    docs.forEach((doc) => {
      doc.lastUpdatedDate = now;
    });
  }
}
