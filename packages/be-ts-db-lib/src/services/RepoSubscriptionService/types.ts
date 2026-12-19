/**
 * The subscribers registered on a repository, one list per method that can
 * be subscribed to. Each subscriber is called with the arguments that method
 * was called with.
 */
export type RepoSubscribers<TRepo extends SubscribableRepo> = {
  [TMethod in keyof SubscribableRepo]: RepoListener<TRepo[TMethod]>[];
};

/**
 * Listeners to register on a repository with `subscribeToChanges`. The
 * parameters of each listener are inferred from the repository's method of
 * the same name.
 */
export type RepoListeners<TRepo extends SubscribableRepo> = {
  [TMethod in keyof SubscribableRepo]?: RepoListener<TRepo[TMethod]>;
};

/**
 * A function that runs when a repository method is called, with the same
 * arguments as that method.
 */
export type RepoListener<TMethod extends SubscribableMethod> = (
  ...args: Parameters<TMethod>
) => Promise<void>;

/**
 * The repository methods that can be subscribed to. This also enforces a very basic shape of
 * repositories as far as method names.
 * 
 * `updateOne` and `deleteOne` were named that only because `delete` is a keyword, so that had
 * to be avoided, then just wanted to be consistent.
 */
export type SubscribableRepo = {
  insertNew: SubscribableMethod;
  insertMany: SubscribableMethod;
  updateOne: SubscribableMethod;
  updateMany: SubscribableMethod;
  deleteOne: SubscribableMethod;
  deleteList: SubscribableMethod;
};

/**
 * Allows the repo to change the method signature for a particular method, and let TS infer
 * the real type.
 */
type SubscribableMethod = (...args: never[]) => Promise<unknown>;
