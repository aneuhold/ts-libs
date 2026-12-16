import type { BaseDocument } from '@aneuhold/core-ts-db-lib';
import type { UUID } from 'crypto';
import type DbOperationMetaData from '../../util/DbOperationMetaData.js';

export type RepoSubscribers<TDocType extends BaseDocument> = {
  insertNew: InsertNewSubscriber<TDocType>[];
  insertMany: InsertManySubscriber<TDocType>[];
  updateOne: UpdateOneSubscriber<TDocType>[];
  updateMany: UpdateManySubscriber<TDocType>[];
  deleteOne: DeleteOneSubscriber[];
  deleteList: DeleteListSubscriber[];
};

export type RepoListeners<TDocType extends BaseDocument> = {
  insertNew?: InsertNewSubscriber<TDocType>;
  insertMany?: InsertManySubscriber<TDocType>;
  updateOne?: UpdateOneSubscriber<TDocType>;
  updateMany?: UpdateManySubscriber<TDocType>;
  deleteOne?: DeleteOneSubscriber;
  deleteList?: DeleteListSubscriber;
};

export type InsertNewSubscriber<TDocType extends BaseDocument> = (
  doc: TDocType,
  meta?: DbOperationMetaData
) => Promise<void>;

export type InsertManySubscriber<TDocType extends BaseDocument> = (
  docs: TDocType[],
  meta?: DbOperationMetaData
) => Promise<void>;

export type UpdateOneSubscriber<TDocType extends BaseDocument> = (
  doc: Partial<TDocType>,
  meta?: DbOperationMetaData
) => Promise<void>;

export type UpdateManySubscriber<TDocType extends BaseDocument> = (
  docs: Partial<TDocType>[],
  meta?: DbOperationMetaData
) => Promise<void>;

export type DeleteOneSubscriber = (docId: UUID, meta?: DbOperationMetaData) => Promise<void>;

export type DeleteListSubscriber = (docIds: UUID[], meta?: DbOperationMetaData) => Promise<void>;
