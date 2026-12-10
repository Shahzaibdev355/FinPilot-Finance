
import { useQuery } from '@tanstack/react-query';
import { getNews } from '../api/news.api';

export function useNews(limit = 10) {
  return useQuery({
    queryKey: ['news', limit],
    queryFn: () => getNews(limit),
  });
}
