import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
/**
 * Delays calls to a function until a period of inactivity has passed.
 *
 * Each call to `schedule` restarts the timer. `callback` runs only once
 * `delay` milliseconds pass without a new call, and it receives the
 * arguments from the most recent `schedule` call.
 *
 * `callback` is always read from the latest render, so the timer does not
 * need to be restarted when the callback's identity changes.
 *
 * Pending calls are cancelled automatically when the component unmounts.
 *
 * @typeParam TArgs - Tuple type of the arguments `callback` accepts. Inferred
 *   from `callback`.
 * @param callback - The function to debounce. It receives the arguments passed
 *   to the most recent `schedule` call.
 * @param delay - Quiet period in milliseconds before `callback` runs.
 * @returns An object with:
 *   - `schedule(...args)`: queues a call. Replaces any call still pending.
 *   - `flush()`: runs the pending call immediately, if there is one.
 *
 * @example
 * ```tsx
 * const { schedule, flush } = useDebouncer((value: string) => {
 *   fetchResults(value);
 * }, 300);
 *
 * <input
 *   onChange={(e) => schedule(e.target.value)}
 *   onBlur={flush}
 * />
 * ```
 */
export function useDebouncer<TArgs extends unknown[]>(
  callback: (...args: TArgs) => void,
  delay: number,
) {
  /** ID of the active timeout, or `null` when no timer is running. */
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /**
   * Arguments of the most recent `schedule` call that has not run yet.
   * `null` means nothing is pending.
   */
  const pending = useRef<TArgs | null>(null);

  /**
   * The latest `callback`. The timer reads from this ref instead of closing
   * over `callback`, so it always calls the current version.
   */
  const latestCallback = useRef(callback);

  // Keep latestCallback in sync with the latest render. useLayoutEffect runs
  // before the browser paints, so a timer that fires right after a render
  // still sees the new callback.
  useLayoutEffect(() => {
    latestCallback.current = callback;
  }, [callback]);

  /**
   * Clears the timer and discards the pending arguments without running
   * `callback`. Stable across renders.
   */
  const cancel = useCallback(() => {
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = null;
    pending.current = null;
  }, []);

  /**
   * Runs the pending call immediately, if there is one, and clears the timer.
   * Does nothing if no call is pending.
   */
  const flush = useCallback(() => {
    // Read the arguments before cancel() clears them.
    const args = pending.current;
    cancel();
    if (args !== null) latestCallback.current(...args);
  }, [cancel]);

  /**
   * Queues a call to `callback` with the given arguments. Any earlier pending
   * call is replaced, and the timer restarts.
   *
   * @param args - Arguments to pass to `callback` when the timer fires.
   */
  const schedule = useCallback(
    (...args: TArgs) => {
      cancel();
      pending.current = args;
      timer.current = setTimeout(flush, delay);
    },
    [cancel, delay, flush],
  );

  // Cancel any pending call on unmount, so `callback` never runs for a
  // component that has already been removed.
  useEffect(() => cancel, [cancel]);

  return { schedule, flush };
}
