/**
 * Mock API switch.
 *
 * .env.development
 *   VITE_USE_MOCK_API=true      # false (or remove) => real API
 *   VITE_MOCK_DELAY_MS=1500     # base latency, so skeletons are visible
 *   VITE_MOCK_FAIL_RATE=0       # 0..1, e.g. 0.3 => 30% of calls fail (tests error UI)
 */

const toNumber = (value: unknown, fallback: number) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
};

export const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API === 'true';

const MOCK_DELAY_MS = toNumber(import.meta.env.VITE_MOCK_DELAY_MS, 1200);
const MOCK_FAIL_RATE = Math.min(
    1,
    Math.max(0, toNumber(import.meta.env.VITE_MOCK_FAIL_RATE, 0)),
);

const sleep = (ms: number) =>
    new Promise<void>((resolve) => setTimeout(resolve, ms));

interface MockOptions {
    /** Override the base delay for this call. */
    delay?: number;
}

/**
 * Resolves with a copy of `data` after a delay. The delay gets up to +50%
 * jitter so separate requests finish at different times, like a real network.
 */
export async function mockResponse<T>(
    data: T,
    { delay = MOCK_DELAY_MS }: MockOptions = {},
): Promise<T> {
    await sleep(delay + Math.random() * delay * 0.5);

    if (Math.random() < MOCK_FAIL_RATE) {
        throw new Error('Mock API: simulated failure');
    }

    return structuredClone(data);
}

/** Same shape as a real "not found" so error UI behaves the same. */
export function mockNotFound(what: string): never {
    throw new Error(`Mock API: no mock data for ${what}`);
}

if (import.meta.env.DEV && USE_MOCK_API) {
    console.info(
        `[mock-api] ON — delay ~${MOCK_DELAY_MS}ms, fail rate ${MOCK_FAIL_RATE}`,
    );
}