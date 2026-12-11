// import { apiClient } from '@/api/axios';

// import type {
//     CompanyResponse,
//     MarketHistory,
//     MarketQuote,
// } from '../types/market.types';

// export async function getMarketQuote(
//     symbol: string,
// ): Promise<MarketQuote> {
//     const response = await apiClient.get<MarketQuote>('/market/quote', {
//         params: {
//             symbol: symbol.toUpperCase(),
//         },
//     });

//     return response.data;
// }

// export async function getMarketHistory(
//     symbol: string,
// ): Promise<MarketHistory> {
//     const response = await apiClient.get<MarketHistory>('/market/history', {
//         params: {
//             symbol: symbol.toUpperCase(),
//         },
//     });

//     return response.data;
// }

// export async function getCompany(
//     symbol: string,
// ): Promise<CompanyResponse> {
//     const response = await apiClient.get<CompanyResponse>('/market/company', {
//         params: {
//             symbol: symbol.toUpperCase(),
//         },
//     });

//     return response.data;
// }

import { apiClient } from "@/api/axios";
import { mockNotFound, mockResponse, USE_MOCK_API } from "@/lib/mock-api";
import { loadMockData } from "@/mocks";

import type {
  CompanyResponse,
  MarketHistory,
  MarketQuote,
} from "../types/market.types";

export async function getMarketQuote(symbol: string): Promise<MarketQuote> {
  const key = symbol.toUpperCase();

  if (USE_MOCK_API) {
    const { market } = await loadMockData();
    const quote = market.quotes[key] ?? mockNotFound(`quote ${key}`);

    return mockResponse(quote);
  }

  const response = await apiClient.get<MarketQuote>("/market/quote", {
    params: {
      symbol: key,
    },
  });

  return response.data;
}

export async function getMarketHistory(symbol: string): Promise<MarketHistory> {
  const key = symbol.toUpperCase();

  if (USE_MOCK_API) {
    const { market } = await loadMockData();
    const data = market.history[key] ?? mockNotFound(`history ${key}`);

    return mockResponse({ symbol: key, data });
  }

  const response = await apiClient.get<MarketHistory>("/market/history", {
    params: {
      symbol: key,
    },
  });

  return response.data;
}

export async function getCompany(symbol: string): Promise<CompanyResponse> {
  const key = symbol.toUpperCase();

  if (USE_MOCK_API) {
    const { market } = await loadMockData();
    const data = market.company[key] ?? mockNotFound(`company ${key}`);

    return mockResponse({ symbol: key, data });
  }

  const response = await apiClient.get<CompanyResponse>("/market/company", {
    params: {
      symbol: key,
    },
  });

  return response.data;
}
