
import { apiClient } from '@/api/axios';
import type { NewsResponse } from '../types/news.types';

export async function getNews(limit = 10): Promise<NewsResponse> {
  const response = await apiClient.get<NewsResponse>('/news', {
    params: { limit },
  });

  return response.data;
}
