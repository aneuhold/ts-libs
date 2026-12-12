import type { UUID } from 'crypto';

/**
 * The result of filtering and sorting tasks.
 */
export type DashboardTaskFilterAndSortResult = {
  filteredAndSortedIds: UUID[];
  /**
   * The IDs of the tasks that were filtered, but still apply to the same
   * category. Does not include tasks that were filtered because of grand
   * children tasks.
   */
  removedIds: UUID[];
};

/**
 * The result of filtering tasks.
 */
export type DashboardTaskFilterResult = {
  /**
   * The IDs of the tasks that satisfy the filter settings.
   */
  resultIds: UUID[];
  /**
   * The IDs of the tasks that were filtered, but still apply to the same
   * category. Does not include tasks that were filtered because of grand
   * children tasks.
   */
  removedIds: UUID[];
};

/**
 * A type for the task filter settings for a particular task.
 */
export type DashboardTaskFilterTaskInfo = {
  taskId: UUID;
  allChildrenIds: UUID[];
};
