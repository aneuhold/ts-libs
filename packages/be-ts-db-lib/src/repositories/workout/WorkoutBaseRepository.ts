import type { BaseDocumentWithAuditDates, BaseDocumentWithType } from '@aneuhold/core-ts-db-lib';
import type { UUID } from 'crypto';
import type { BulkWriteResult, DeleteResult, Filter, UpdateResult } from 'mongodb';
import type DbOperationMetaData from '../../util/DbOperationMetaData.js';
import CleanDocument from '../../util/DocumentCleaner.js';
import type IValidator from '../../validators/BaseValidator.js';
import BaseRepositoryWithAuditDates from '../BaseRepositoryWithAuditDates.js';

/**
 * A base repository for the `workout` collection.
 */
export default abstract class WorkoutBaseRepository<
  TBaseType extends BaseDocumentWithType & BaseDocumentWithAuditDates
> extends BaseRepositoryWithAuditDates<TBaseType> {
  static #COLLECTION_NAME = 'workout';

  constructor(
    protected docType: string,
    validator: IValidator<TBaseType>,
    updateCleaner?: (doc: Partial<TBaseType>) => Partial<TBaseType>
  ) {
    const defaultUpdateCleaner = (doc: Partial<TBaseType>) =>
      CleanDocument.docType(updateCleaner ? updateCleaner(doc) : doc);
    const defaultFilter: Filter<BaseDocumentWithType> = { docType };
    super(WorkoutBaseRepository.#COLLECTION_NAME, validator, defaultFilter, defaultUpdateCleaner);
  }

  override async insertNew(
    newDoc: TBaseType,
    meta?: DbOperationMetaData
  ): Promise<TBaseType | null> {
    meta?.recordDocTypeTouched(this.docType);
    return super.insertNew(newDoc, meta);
  }

  override async insertMany(
    newDocs: TBaseType[],
    meta?: DbOperationMetaData
  ): Promise<TBaseType[]> {
    meta?.recordDocTypeTouched(this.docType);
    return super.insertMany(newDocs, meta);
  }

  override async insertManyIfAbsent(
    newDocs: TBaseType[],
    meta?: DbOperationMetaData
  ): Promise<TBaseType[]> {
    meta?.recordDocTypeTouched(this.docType);
    return super.insertManyIfAbsent(newDocs, meta);
  }

  override async updateOne(
    updatedDoc: Partial<TBaseType>,
    meta?: DbOperationMetaData
  ): Promise<UpdateResult> {
    meta?.recordDocTypeTouched(this.docType);
    return super.updateOne(updatedDoc, meta);
  }

  override async updateMany(
    updatedDocs: Partial<TBaseType>[],
    meta?: DbOperationMetaData
  ): Promise<BulkWriteResult> {
    meta?.recordDocTypeTouched(this.docType);
    return super.updateMany(updatedDocs, meta);
  }

  override async deleteOne(
    docId: UUID,
    meta?: DbOperationMetaData,
    isHardDelete = false
  ): Promise<DeleteResult> {
    meta?.recordDocTypeTouched(this.docType);
    return super.deleteOne(docId, meta, isHardDelete);
  }

  override async deleteList(
    docIds: UUID[],
    meta?: DbOperationMetaData,
    isHardDelete = false
  ): Promise<DeleteResult> {
    meta?.recordDocTypeTouched(this.docType);
    return super.deleteList(docIds, meta, isHardDelete);
  }

  override async deleteAll(meta?: DbOperationMetaData): Promise<DeleteResult> {
    meta?.recordDocTypeTouched(this.docType);
    return super.deleteAll();
  }
}
