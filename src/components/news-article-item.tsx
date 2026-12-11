import { ArrowUpRight } from 'lucide-react';

import type { NewsArticle } from '@/features/news/types/news.types';
import { formatPublished } from '@/utils/news-format';

import { SentimentBadge } from './sentiment-badge';

export function NewsArticleItem({ article }: { article: NewsArticle }) {
  return (
    <li>
      <a
        href={article.url}
        target="_blank"
        rel="noreferrer"
        className="group block px-6 py-6 transition hover:bg-muted/40 focus-visible:bg-muted/40 focus-visible:outline-none md:px-8"
        data-testid={`link-news-${article.title.slice(0, 8)}`}
      >
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
          <span className="font-bold">{article.source}</span>
          <span aria-hidden="true">·</span>
          <time>{formatPublished(article.published_at)}</time>
        </div>

        <div className="mt-2.5 flex items-start justify-between gap-4">
          <h3 className="line-clamp-2 text-[15px] font-bold leading-6 tracking-[-0.01em] transition group-hover:text-primary">
            {article.title}
          </h3>

          <ArrowUpRight
            aria-hidden="true"
            className="mt-1 h-4 w-4 shrink-0 text-muted-foreground/50 transition group-hover:text-primary"
          />
        </div>

        {article.summary ? (
          <p className="mt-2 line-clamp-2 max-w-3xl text-[13px] leading-6 text-muted-foreground">
            {article.summary}
          </p>
        ) : null}

        {article.sentiment_label ? (
          <div className="mt-4">
            <SentimentBadge
              label={article.sentiment_label}
              score={article.sentiment_score}
            />
          </div>
        ) : null}
      </a>
    </li>
  );
}