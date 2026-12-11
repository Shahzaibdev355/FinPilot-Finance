import { useCallback } from 'react';
import {
    queryOptions,
    useQuery,
    useQueryClient,
} from '@tanstack/react-query';

import {
    getCompany,
    getMarketHistory,
    getMarketQuote,
} from '../api/market.api';

const THIRTY_SECONDS = 30 * 1000;
const FIVE_MINUTES = 5 * 60 * 1000;
const THIRTY_MINUTES = 30 * 60 * 1000;

/**
 * Shared query definitions so hooks and prefetching use identical keys.
 * staleTime means switching back to a symbol you already viewed is instant
 * instead of refetching (and re-showing a loading state) every time.
 */
export const marketQueries = {
    quote: (symbol: string) =>
        queryOptions({
            queryKey: ['market', 'quote', symbol],
            queryFn: () => getMarketQuote(symbol),
            staleTime: THIRTY_SECONDS,
        }),
    history: (symbol: string) =>
        queryOptions({
            queryKey: ['market', 'history', symbol],
            queryFn: () => getMarketHistory(symbol),
            staleTime: FIVE_MINUTES,
        }),
    company: (symbol: string) =>
        queryOptions({
            queryKey: ['market', 'company', symbol],
            queryFn: () => getCompany(symbol),
            staleTime: THIRTY_MINUTES,
        }),
};

export function useMarketQuote(symbol: string) {
    return useQuery({
        ...marketQueries.quote(symbol),
        enabled: Boolean(symbol),
    });
}

export function useMarketHistory(symbol: string) {
    return useQuery({
        ...marketQueries.history(symbol),
        enabled: Boolean(symbol),
    });
}

export function useCompany(symbol: string) {
    return useQuery({
        ...marketQueries.company(symbol),
        enabled: Boolean(symbol),
    });
}

/** Warm the cache for a symbol (e.g. on hover) so the click feels instant. */
export function usePrefetchMarket() {
    const queryClient = useQueryClient();

    return useCallback(
        (symbol: string) => {
            void queryClient.prefetchQuery(marketQueries.quote(symbol));
            void queryClient.prefetchQuery(marketQueries.history(symbol));
            void queryClient.prefetchQuery(marketQueries.company(symbol));
        },
        [queryClient],
    );
}