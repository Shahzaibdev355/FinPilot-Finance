
export type NewsSentimentLabel =
  | 'Bullish'
  | 'Somewhat-Bullish'
  | 'Neutral'
  | 'Somewhat-Bearish'
  | 'Bearish';

export interface NewsArticle {
  title: string;
  url: string;
  summary: string;
  source: string;
  published_at: string;
  sentiment_score: number | null;
  sentiment_label: NewsSentimentLabel | null;
}

export interface NewsResponse {
  ticker: string | null;
  articles: NewsArticle[];
}
