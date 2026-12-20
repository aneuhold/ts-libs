import type { RepoSubscribers, SubscribableRepo } from './types.js';

/**
 * A subscription service that allows repositories to subscribe to events
 * that happen in other repositories.
 */
export default class RepoSubscriptionService {
  /**
   * A utility method to get a default empty set of subscribers for a
   * repository.
   */
  static getDefaultSubscribers<TRepo extends SubscribableRepo>(): RepoSubscribers<TRepo> {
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
