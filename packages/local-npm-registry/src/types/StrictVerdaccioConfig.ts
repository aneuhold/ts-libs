import type { Config as VerdaccioConfig } from '@verdaccio/types';

/**
 * A partial Verdaccio config where `storage` is always set.
 */
export type StrictVerdaccioConfig = Partial<VerdaccioConfig> & {
  storage: string;
};
