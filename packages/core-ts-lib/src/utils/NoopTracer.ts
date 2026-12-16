import type { ISpan, ITracer } from '../interfaces/ITracer.js';

/**
 * A tracer implementation that performs no operations.
 * Useful as a default or in environments where tracing is disabled.
 */
export default class NoopTracer implements ITracer {
  /**
   * Executes the callback directly without creating a real span.
   *
   * @param _name - The name of the operation (unused).
   * @param callback - The asynchronous function to execute.
   */
  async startSpan<T>(_name: string, callback: (span?: ISpan) => Promise<T>): Promise<T> {
    // Provide a dummy span object that does nothing
    const noopSpan: ISpan = {
      setStatus: () => {}
    };
    return callback(noopSpan);
  }

  /** Does nothing. */
  captureException(): void {}

  /** Does nothing. */
  captureMessage(): void {}

  /** Returns true immediately. */
  flush(): Promise<boolean> {
    return Promise.resolve(true);
  }

  /** Returns false. */
  isEnabled(): boolean {
    return false;
  }
}
