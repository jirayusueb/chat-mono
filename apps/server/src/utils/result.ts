/**
 * Result utility for functional error handling
 * Provides a type-safe way to handle success and error cases
 */

export type Result<T, E = Error> = Ok<T> | Err<E>;

export class Ok<T> {
  readonly _tag = 'Ok' as const;
  readonly value: T;

  constructor(value: T) {
    this.value = value;
  }

  /**
   * Map the success value to a new value
   */
  map<U>(fn: (value: T) => U): Result<U, never> {
    return new Ok(fn(this.value));
  }

  /**
   * Map the success value to a new Result
   */
  flatMap<U, F>(fn: (value: T) => Result<U, F>): Result<U, F> {
    return fn(this.value);
  }

  /**
   * Map the error value (no-op for Success)
   */
  mapErr<F>(_fn: (error: never) => F): Result<T, F> {
    return this as unknown as Result<T, F>;
  }

  /**
   * Get the value or throw if it's a failure
   */
  unwrap(): T {
    return this.value;
  }

  /**
   * Get the value or return a default value
   */
  unwrapOr(_defaultValue: T): T {
    return this.value;
  }

  /**
   * Get the value or compute a default value
   */
  unwrapOrElse(_fn: () => T): T {
    return this.value;
  }

  /**
   * Get the error (throws for Success)
   */
  unwrapErr(): never {
    throw new Error('Cannot unwrap error from Success');
  }

  /**
   * Pattern matching
   */
  match<U>(patterns: { ok: (value: T) => U; err: (error: never) => U }): U {
    return patterns.ok(this.value);
  }

  /**
   * Execute a function if success
   */
  tap(fn: (value: T) => void): Result<T, never> {
    fn(this.value);
    return this;
  }

  /**
   * Execute a function if failure (no-op for Success)
   */
  tapErr(_fn: (error: never) => void): Result<T, never> {
    return this;
  }

  /**
   * Check if the result is a success
   */
  isOk(): this is Ok<T> {
    return true;
  }

  /**
   * Check if the result is a failure
   */
  isErr(): this is never {
    return false;
  }
}

export class Err<E> {
  readonly _tag = 'Err' as const;
  readonly error: E;

  constructor(error: E) {
    this.error = error;
  }

  /**
   * Map the success value (no-op for Failure)
   */
  map<U>(_fn: (value: never) => U): Result<U, E> {
    return this as unknown as Result<U, E>;
  }

  /**
   * Map the success value to a new Result (no-op for Failure)
   */
  flatMap<U, F>(_fn: (value: never) => Result<U, F>): Result<U, E> {
    return this as unknown as Result<U, E>;
  }

  /**
   * Map the error value to a new error
   */
  mapErr<F>(fn: (error: E) => F): Result<never, F> {
    return new Err(fn(this.error));
  }

  /**
   * Get the value (throws for Failure)
   */
  unwrap(): never {
    throw new Error(`Cannot unwrap value from Failure: ${this.error}`);
  }

  /**
   * Get the value or return a default value
   */
  unwrapOr<T>(defaultValue: T): T {
    return defaultValue;
  }

  /**
   * Get the value or compute a default value
   */
  unwrapOrElse<T>(fn: () => T): T {
    return fn();
  }

  /**
   * Get the error
   */
  unwrapErr(): E {
    return this.error;
  }

  /**
   * Pattern matching
   */
  match<U>(patterns: { ok: (value: never) => U; err: (error: E) => U }): U {
    return patterns.err(this.error);
  }

  /**
   * Execute a function if success (no-op for Failure)
   */
  tap(_fn: (value: never) => void): Result<never, E> {
    return this;
  }

  /**
   * Execute a function if failure
   */
  tapErr(fn: (error: E) => void): Result<never, E> {
    fn(this.error);
    return this;
  }

  /**
   * Check if the result is a success
   */
  isSuccess(): this is never {
    return false;
  }

  /**
   * Check if the result is a success
   */
  isOk(): this is never {
    return false;
  }

  /**
   * Check if the result is a failure
   */
  isErr(): this is Err<E> {
    return true;
  }
}

/**
 * Create a success result
 */
export function ok<T>(value: T): Ok<T> {
  return new Ok(value);
}

/**
 * Create a failure result
 */
export function err<E>(error: E): Err<E> {
  return new Err(error);
}

/**
 * Create a result from a function that might throw
 */
export function safe<T, E = Error>(
  fn: () => T,
  errorMapper?: (error: unknown) => E
): Result<T, E> {
  try {
    return ok(fn());
  } catch (error) {
    const mappedError = errorMapper ? errorMapper(error) : (error as E);
    return err(mappedError);
  }
}

/**
 * Create a result from a promise
 */
export async function safeAsync<T, E = Error>(
  promise: Promise<T>,
  errorMapper?: (error: unknown) => E
): Promise<Result<T, E>> {
  try {
    const value = await promise;
    return ok(value);
  } catch (error) {
    const mappedError = errorMapper ? errorMapper(error) : (error as E);
    return err(mappedError);
  }
}

/**
 * Combine multiple results into a single result
 * Returns success with array of values if all succeed, or first failure
 */
export function combine<T extends readonly unknown[], E>(
  results: { [K in keyof T]: Result<T[K], E> }
): Result<T, E> {
  const values: unknown[] = [];

  for (let i = 0; i < results.length; i++) {
    const result = results[i];
    if (result.isErr()) {
      return result as Err<E>;
    }
    values[i] = result.unwrap();
  }

  return ok(values as unknown as T);
}

/**
 * Collect all results, separating successes and failures
 */
export function partition<T, E>(
  results: Result<T, E>[]
): { successes: T[]; failures: E[] } {
  const successes: T[] = [];
  const failures: E[] = [];

  for (const result of results) {
    if (result.isOk()) {
      successes.push(result.unwrap());
    } else {
      failures.push(result.unwrapErr());
    }
  }

  return { successes, failures };
}

/**
 * Type guard to check if a result is a success
 */
export function isOk<T, E>(result: Result<T, E>): result is Ok<T> {
  return result.isOk();
}

/**
 * Type guard to check if a result is a failure
 */
export function isErr<T, E>(result: Result<T, E>): result is Err<E> {
  return result.isErr();
}
