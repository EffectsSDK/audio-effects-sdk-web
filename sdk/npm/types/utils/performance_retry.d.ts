/**
 * Automatic recovery after the denoiser is stopped for falling behind real time.
 *
 * Most such stops are one-off: the worker lost priority while the user switched
 * applications, or the machine had a short load spike. Switching the denoiser
 * back on a moment later usually just works, so the SDK does that itself a
 * limited number of times before reporting the stop as final.
 */
export interface PerformanceRetryOptions {
    /** Restarts allowed before giving up (default 3). 0 disables the feature. */
    attempts?: number;
    /** Pause before each restart, ms (default 1000). */
    delayMs?: number;
    /** Stable running time after which used attempts are forgotten, ms (default 60000). */
    resetAfterMs?: number;
}
export declare const DEFAULT_PERFORMANCE_RETRY: Required<PerformanceRetryOptions>;
/** Turns the public option (object, boolean or nothing) into complete, sane settings. */
export declare function normalizePerformanceRetry(value: unknown): Required<PerformanceRetryOptions>;
export interface PerformanceRetryClock {
    now(): number;
    setTimeout(callback: () => void, ms: number): unknown;
    clearTimeout(handle: unknown): void;
}
export declare class PerformanceRetry {
    private readonly options;
    private readonly restart;
    private readonly clock;
    private used;
    private timer;
    private runningSince;
    constructor(options: () => Required<PerformanceRetryOptions>, restart: () => void, clock?: PerformanceRetryClock);
    /**
     * Call when the denoiser has been stopped for performance. Returns the number
     * of the restart that was scheduled (1-based), or 0 when no attempts are left
     * and the stop is final.
     */
    onPerformanceStop(): number;
    /** True while a restart is scheduled but has not happened yet. */
    get pending(): boolean;
    /** Forget everything: an explicit run()/stop() by the application starts afresh. */
    reset(): void;
}
