// import { apiClient } from '@/api/axios';
// import type { NewsResponse } from '../types/news.types';

// export async function getNews(limit = 10): Promise<NewsResponse> {
//   const response = await apiClient.get<NewsResponse>('/news', {
//     params: { limit },
//   });

//   return response.data;
// }

import { apiClient } from '@/api/axios';
import { mockResponse, USE_MOCK_API } from '@/lib/mock-api';
import { getMockNews } from '@/mocks';

import type { NewsResponse } from '../types/news.types';

export async function getNews(limit = 10): Promise<NewsResponse> {
  if (USE_MOCK_API) {
    return mockResponse(await getMockNews(limit));
  }

  const response = await apiClient.get<NewsResponse>('/news', {
    params: { limit },
  });

  return response.data;
}