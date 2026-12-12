import type { BaseDocument } from '@aneuhold/core-ts-db-lib';
import type { RepoSubscribers } from './types.js';

/**
 * A subscription service that allows repositories to subscribe to events
 * that happen in other repositories.
 */
export default class RepoSubscriptionService {
  /**
   * A utility method to get a default empty set of subscribers for a
   * repository.
   */
  static getDefaultSubscribers<TDocType extends BaseDocument>(): RepoSubscribers<TDocType> {
    return {
      insertNew: [],
      insertMany: [],
      updateOne: [],
      updateMany: [],
      deleteOne: [],
      deleteList: []
    };
  }
}
