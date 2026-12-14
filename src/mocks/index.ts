import type {
    CompanyData,
    HistoricalPrice,
    MarketQuote,
} from '@/features/market/types/market.types';
import type { NewsResponse } from '@/features/news/types/news.types';

interface MockData {
    market: {
        quotes: Record<string, MarketQuote>;
        history: Record<string, HistoricalPrice[]>;
        company: Record<string, CompanyData>;
    };
    news: NewsResponse;
}

/**
 * Loaded with a dynamic import so the JSON becomes its own chunk
 * and is never downloaded when VITE_USE_MOCK_API is off.
 */
let cache: Promise<MockData> | null = null;

export function loadMockData(): Promise<MockData> {
    cache ??= import('./finpilot.mock.json').then(
        (module) => module.default as unknown as MockData,
    );

    return cache;
}

export async function getMockNews(limit = 10): Promise<NewsResponse> {
    const { news } = await loadMockData();

    return { ...news, articles: news.articles.slice(0, limit) };
}