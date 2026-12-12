import type { ILogger } from '../interfaces/ILogger.js';

/**
 * A logger implementation that performs no operations.
 * Useful as a default or in environments where logging is disabled.
 */
export default class NoopLogger implements ILogger {
  info(): void {}
  success(): void {}
  warn(): void {}
  error(): void {}
  get verbose(): ILogger {
    // Return itself, as it does nothing anyway
    return this;
  }
  setVerboseLogging(): void {}
  isVerboseLoggingEnabled(): boolean {
    return false;
  }
}
