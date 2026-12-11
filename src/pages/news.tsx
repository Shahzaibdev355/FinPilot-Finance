import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Newspaper, Search } from 'lucide-react';

import { NewsArticleItem } from '@/components/news-article-item';
import { useNews } from '@/features/news/hooks/use-news';
import { showApiError } from '@/lib/api-error';

import { LoadingBlock, PageHeader } from '@/components/finpilot-shell';

const PAGE_SIZE = 8;
// How many articles we request. Filtering and pagination happen client-side.
const FETCH_LIMIT = 50;

export default function News() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const listRef = useRef<HTMLDivElement>(null);

  const newsQuery = useNews(FETCH_LIMIT);
  const articles = newsQuery.data?.articles ?? [];

  useEffect(() => {
    if (newsQuery.isError && newsQuery.error) showApiError(newsQuery.error);
  }, [newsQuery.isError, newsQuery.error]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return articles;

    return articles.filter((article) =>
      `${article.title} ${article.summary} ${article.source}`
        .toLowerCase()
        .includes(query),
    );
  }, [articles, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);

  const goToPage = (next: number) => {
    setPage(next);
    listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const clearSearch = () => {
    setSearch('');
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-[1100px] space-y-8 pb-12">
      <PageHeader
        eyebrow="Market intelligence"
        title="News"
        description="Recent financial headlines across the market."
        action={
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search headlines"
              aria-label="Search headlines"
              className="h-10 w-full rounded-xl border border-input bg-card pl-9 pr-3 text-xs outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 md:w-72"
              data-testid="input-news-search"
            />
          </div>
        }
      />

      {/* List */}
      <div
        ref={listRef}
        className="scroll-mt-6 overflow-hidden rounded-2xl border border-border bg-card"
      >
        {newsQuery.isLoading ? (
          <div className="space-y-px">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="px-6 py-6 md:px-8">
                <LoadingBlock className="h-3 w-40" />
                <LoadingBlock className="mt-3 h-5 w-3/4" />
                <LoadingBlock className="mt-3 h-4 w-full" />
                <LoadingBlock className="mt-4 h-6 w-28" />
              </div>
            ))}
          </div>
        ) : newsQuery.isError ? (
          <div className="flex flex-col items-start gap-3 p-8 text-xs text-muted-foreground">
            <span>Couldn&apos;t load the news feed.</span>

            <button
              type="button"
              onClick={() => newsQuery.refetch()}
              className="rounded-lg border border-input bg-card px-3 py-1.5 font-bold text-foreground transition hover:border-primary/40 hover:text-primary"
            >
              Try again
            </button>
          </div>
        ) : visible.length === 0 ? (
          <div className="flex flex-col items-center gap-3 px-6 py-16 text-center text-xs text-muted-foreground">
            <Newspaper className="h-6 w-6" />

            {articles.length === 0
              ? 'No recent coverage found.'
              : 'No headlines match your search.'}

            {articles.length > 0 ? (
              <button
                type="button"
                onClick={clearSearch}
                className="font-bold text-primary hover:underline"
              >
                Clear search
              </button>
            ) : null}
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {visible.map((article) => (
              <NewsArticleItem
                key={article.url || article.title}
                article={article}
              />
            ))}
          </ul>
        )}

        {filtered.length > PAGE_SIZE ? (
          <div className="flex items-center justify-between border-t border-border px-6 py-4 md:px-8">
            <span className="font-mono text-[11px] text-muted-foreground">
              {start + 1}–{Math.min(start + PAGE_SIZE, filtered.length)} of{' '}
              {filtered.length}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Previous page"
                className="grid h-9 w-9 place-items-center rounded-lg border border-input text-muted-foreground transition hover:border-primary/40 hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-input disabled:hover:text-muted-foreground"
                data-testid="button-news-prev"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <span className="min-w-[72px] text-center font-mono text-[11px] text-muted-foreground">
                {currentPage} / {totalPages}
              </span>

              <button
                type="button"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Next page"
                className="grid h-9 w-9 place-items-center rounded-lg border border-input text-muted-foreground transition hover:border-primary/40 hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-input disabled:hover:text-muted-foreground"
                data-testid="button-news-next"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}