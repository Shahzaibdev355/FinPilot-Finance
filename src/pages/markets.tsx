import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Newspaper,
  Search,
  Star,
} from 'lucide-react';

import {
  useCompany,
  useMarketHistory,
  useMarketQuote,
  usePrefetchMarket,
} from '@/features/market/hooks/use-market';
import { useNews } from '@/features/news/hooks/use-news';

import { MARKET_SYMBOLS } from '@/features/market/constant/market-symbols';
import { showApiError } from '@/lib/api-error';

import { LoadingBlock, PageHeader } from '@/components/finpilot-shell';
import { MarketChart } from '@/components/data-viz';
import type { CompanyData } from '@/features/market/types/market.types';

/* -------------------------------------------------------------------------- */
/* Config                                                                     */
/* -------------------------------------------------------------------------- */

const NEWS_PAGE_SIZE = 5;
// How many articles we ask the API for. Pagination happens client-side
// on top of this, so raise it if your backend allows more.
const NEWS_FETCH_LIMIT = 30;

type Article = NonNullable<
  ReturnType<typeof useNews>['data']
>['articles'][number];

type MarketTab = 'chart' | 'fundamentals';

const MARKET_TABS: { id: MarketTab; label: string }[] = [
  { id: 'chart', label: 'Price chart' },
  { id: 'fundamentals', label: 'Company fundamentals' },
];

/* -------------------------------------------------------------------------- */
/* Formatters                                                                 */
/* -------------------------------------------------------------------------- */

const money = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);

const formatLargeNumber = (value: string | number) => {
  const number = Number(value);

  if (!Number.isFinite(number)) return String(value);

  if (number >= 1_000_000_000_000)
    return `$${(number / 1_000_000_000_000).toFixed(2)}T`;

  if (number >= 1_000_000_000)
    return `$${(number / 1_000_000_000).toFixed(2)}B`;

  if (number >= 1_000_000) return `$${(number / 1_000_000).toFixed(2)}M`;

  return money(number);
};

const formatPublishedDate = (value: string) => {
  if (!value) return '';

  const date = new Date(
    value.length === 15 ? `${value.slice(0, 8)}T${value.slice(9)}` : value,
  );

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
};

/* -------------------------------------------------------------------------- */
/* Small helpers                                                              */
/* -------------------------------------------------------------------------- */

/** Fires the error toast once per error instead of on every render. */
function useApiErrorToast(isError: boolean, error: unknown) {
  useEffect(() => {
    if (isError && error) showApiError(error);
  }, [isError, error]);
}

function SectionError({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-xl border border-dashed border-border bg-muted/40 p-5 text-xs text-muted-foreground">
      <span>{message}</span>
      {onRetry ? (
        <button
          onClick={onRetry}
          className="rounded-lg border border-input bg-card px-3 py-1.5 font-bold text-foreground transition hover:border-primary/40 hover:text-primary"
        >
          Try again
        </button>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Fundamentals tab                                                           */
/* -------------------------------------------------------------------------- */

const formatCount = (value: number | string | null | undefined) => {
  if (value === null || value === undefined || value === '') return '—';

  const number = Number(value);

  return Number.isFinite(number) ? number.toLocaleString() : String(value);
};

function FundamentalsPanel({ data }: { data: CompanyData }) {
  const [expanded, setExpanded] = useState(false);

  const stats: [string, string][] = [
    ['Market cap', formatLargeNumber(data.marketCap)],
    ['Beta', Number.isFinite(data.beta) ? data.beta.toFixed(2) : '—'],
    ['52-week range', data.range || '—'],
    ['Last dividend', data.lastDividend ? money(data.lastDividend) : '—'],
    ['Volume', formatCount(data.volume)],
    ['Avg. volume', formatCount(data.averageVolume)],
    ['CEO', data.ceo || '—'],
    ['Employees', formatCount(data.fullTimeEmployees)],
  ];

  const description = data.description ?? '';

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-xl bg-muted/50 p-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              {label}
            </div>

            <div className="mt-2 break-words font-mono text-sm font-medium">
              {value}
            </div>
          </div>
        ))}
      </div>

      {description ? (
        <div className="mt-6 border-t border-border pt-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
            About
          </div>

          <p
            className={`mt-3 text-xs leading-6 text-muted-foreground ${
              expanded ? '' : 'line-clamp-3'
            }`}
          >
            {description}
          </p>

          {description.length > 240 ? (
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              className="mt-2 text-xs font-bold text-primary hover:underline"
            >
              {expanded ? 'Show less' : 'Read more'}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* News panel (paginated)                                                     */
/* -------------------------------------------------------------------------- */

function NewsPanel({
  articles,
  isLoading,
  isError,
  onRetry,
}: {
  articles: Article[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}) {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(articles.length / NEWS_PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * NEWS_PAGE_SIZE;
  const visible = articles.slice(start, start + NEWS_PAGE_SIZE);

  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 md:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-extrabold tracking-[-0.02em]">
            Latest market news
          </h2>
          <p className="mt-1.5 text-xs text-muted-foreground">
            Recent financial headlines across the market
          </p>
        </div>

        {articles.length > 0 ? (
          <span className="shrink-0 rounded-full bg-[#fff7dc] px-2.5 py-1 font-mono text-[10px] text-[#8b671c]">
            {articles.length} articles
          </span>
        ) : null}
      </div>

      <div className="mt-6 flex-1">
        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: NEWS_PAGE_SIZE }).map((_, index) => (
              <LoadingBlock key={index} className="h-16" />
            ))}
          </div>
        ) : isError ? (
          <SectionError message="Couldn't load the news feed." onRetry={onRetry} />
        ) : visible.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-10 text-center text-xs text-muted-foreground">
            <Newspaper className="h-5 w-5" />
            No recent coverage found.
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {visible.map((article) => (
              <li key={article.url || article.title}>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group -mx-3 block rounded-xl px-3 py-4 transition hover:bg-muted/60"
                  data-testid={`link-news-${article.title.slice(0, 8)}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="line-clamp-2 text-[13px] font-bold leading-5 group-hover:text-primary">
                      {article.title}
                    </div>

                    <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground/50 transition group-hover:text-primary" />
                  </div>

                  <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                    {article.source} · {formatPublishedDate(article.published_at)}
                  </div>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      {articles.length > NEWS_PAGE_SIZE ? (
        <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
          <span className="font-mono text-[10px] text-muted-foreground">
            {start + 1}–{Math.min(start + NEWS_PAGE_SIZE, articles.length)} of{' '}
            {articles.length}
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="grid h-8 w-8 place-items-center rounded-lg border border-input text-muted-foreground transition hover:border-primary/40 hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-input disabled:hover:text-muted-foreground"
              data-testid="button-news-prev"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <span className="min-w-[64px] text-center font-mono text-[11px] text-muted-foreground">
              {currentPage} / {totalPages}
            </span>

            <button
              onClick={() => setPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="grid h-8 w-8 place-items-center rounded-lg border border-input text-muted-foreground transition hover:border-primary/40 hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-input disabled:hover:text-muted-foreground"
              data-testid="button-news-next"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

export default function MarketsPage() {
  const [search, setSearch] = useState('');
  const [symbol, setSymbol] = useState('NVDA');
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<MarketTab>('chart');

  const prefetchMarket = usePrefetchMarket();

  const selectedMetadata =
    MARKET_SYMBOLS.find((market) => market.symbol === symbol) ??
    MARKET_SYMBOLS[0];

  const isWatching = watchlist.includes(symbol);

  const quoteQuery = useMarketQuote(symbol);
  const historyQuery = useMarketHistory(symbol);
  const companyQuery = useCompany(symbol);
  const newsQuery = useNews(NEWS_FETCH_LIMIT);

  const quote = quoteQuery.data;
  const history = historyQuery.data;
  const company = companyQuery.data;

  useApiErrorToast(quoteQuery.isError, quoteQuery.error);
  useApiErrorToast(historyQuery.isError, historyQuery.error);
  useApiErrorToast(companyQuery.isError, companyQuery.error);
  useApiErrorToast(newsQuery.isError, newsQuery.error);

  const filteredMarkets = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return MARKET_SYMBOLS;

    return MARKET_SYMBOLS.filter((market) =>
      `${market.symbol} ${market.name}`.toLowerCase().includes(query),
    );
  }, [search]);

  const chartValues = useMemo(() => {
    if (!history?.data) return [];

    return [...history.data].reverse().map((item) => item.close);
  }, [history]);

  const selectSymbol = (next: string) => setSymbol(next);

  const toggleWatch = () =>
    setWatchlist((current) =>
      current.includes(symbol)
        ? current.filter((item) => item !== symbol)
        : [...current, symbol],
    );

  const isUp = (quote?.change_percent ?? 0) >= 0;

  return (
    <div className="mx-auto max-w-[1400px] space-y-10 pb-12">
      <PageHeader
        eyebrow="Market intelligence"
        title="Markets"
        description="Search, compare, and understand the companies shaping your portfolio."
        action={
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search companies or tickers"
              className="h-10 w-full rounded-xl border border-input bg-card pl-9 pr-3 text-xs outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 md:w-72"
              data-testid="input-market-search"
            />
          </div>
        }
      />

      <div className="grid gap-8 xl:grid-cols-[300px_minmax(0,1fr)]">
        {/* ------------------------------ Sidebar ------------------------------ */}
        <aside className="h-fit rounded-2xl border border-border bg-card p-5 xl:sticky xl:top-6">
          <div className="mb-4 flex items-center justify-between px-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              In focus
            </span>

            <span className="font-mono text-[10px] text-muted-foreground">
              {filteredMarkets.length} results
            </span>
          </div>

          {/* Horizontal scroller on small screens, vertical list on xl */}
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 xl:flex-col xl:overflow-visible xl:pb-0">
            {filteredMarkets.length === 0 ? (
              <div
                className="w-full px-2 py-8 text-center text-xs text-muted-foreground"
                data-testid="status-empty-markets"
              >
                No companies found.
              </div>
            ) : (
              filteredMarkets.map((market) => {
                const active = market.symbol === symbol;

                return (
                  <button
                    key={market.symbol}
                    onClick={() => selectSymbol(market.symbol)}
                    onMouseEnter={() => prefetchMarket(market.symbol)}
                    onFocus={() => prefetchMarket(market.symbol)}
                    aria-pressed={active}
                    className={`flex shrink-0 items-center gap-3 rounded-xl p-3 text-left transition xl:w-full ${
                      active
                        ? 'bg-[#eff7f5] text-primary'
                        : 'hover:bg-muted'
                    }`}
                    data-testid={`button-market-${market.symbol}`}
                  >
                    <span
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-[10px] font-bold text-primary-foreground"
                      style={{ backgroundColor: market.color }}
                    >
                      {market.symbol.slice(0, 2)}
                    </span>

                    <span className="min-w-0 pr-2 xl:flex-1">
                      <span className="block text-xs font-bold">
                        {market.symbol}
                      </span>

                      <span className="block max-w-[160px] truncate text-[11px] text-muted-foreground xl:max-w-none">
                        {market.name}
                      </span>
                    </span>

                    {watchlist.includes(market.symbol) ? (
                      <Star className="ml-auto hidden h-3.5 w-3.5 fill-[#e6b94c] text-[#e6b94c] xl:block" />
                    ) : null}
                  </button>
                );
              })
            )}
          </div>

          <div className="mt-6 border-t border-border pt-5">
            <div className="px-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
              Watchlist
            </div>

            {watchlist.length === 0 ? (
              <div className="mt-3 rounded-xl border border-dashed border-border p-4 text-[11px] leading-5 text-muted-foreground">
                Tap the star on a company to track it here.
              </div>
            ) : (
              <div className="mt-3 flex flex-wrap gap-2">
                {watchlist.map((item) => (
                  <button
                    key={item}
                    onClick={() => selectSymbol(item)}
                    onMouseEnter={() => prefetchMarket(item)}
                    className="rounded-full border border-[#e6b94c]/60 bg-[#fff7dc] px-3 py-1 font-mono text-[11px] font-bold text-[#8b671c] transition hover:border-[#e6b94c]"
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>
        </aside>

        {/* ------------------------------ Main column ------------------------------ */}
        <div className="min-w-0 space-y-8">
          {/* Hero: identity, price, chart */}
          <section className="rounded-2xl border border-border bg-card p-6 md:p-8">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
              <div className="flex items-center gap-4">
                <span
                  className="grid h-14 w-14 shrink-0 place-items-center rounded-xl text-sm font-bold text-primary-foreground"
                  style={{ backgroundColor: selectedMetadata.color }}
                >
                  {symbol.slice(0, 2)}
                </span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2
                      className="text-2xl font-extrabold tracking-[-0.05em]"
                      data-testid="text-market-symbol"
                    >
                      {symbol}
                    </h2>

                    {company ? (
                      <span className="rounded-full bg-muted px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                        {company.data.exchange}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {company
                      ? `${company.data.companyName} · ${company.data.sector}`
                      : selectedMetadata.name}
                  </p>
                </div>
              </div>

              <button
                onClick={toggleWatch}
                className={`inline-flex h-10 items-center justify-center gap-2 rounded-xl border px-4 text-xs font-bold transition ${
                  isWatching
                    ? 'border-[#e6b94c] bg-[#fff7dc] text-[#8b671c]'
                    : 'border-input text-muted-foreground hover:border-primary/40 hover:text-primary'
                }`}
                data-testid="button-watch-market"
              >
                <Star
                  className={`h-3.5 w-3.5 ${isWatching ? 'fill-current' : ''}`}
                />

                {isWatching ? 'Watching' : 'Add to watchlist'}
              </button>
            </div>

            {/* Price */}
            <div className="mt-10">
              {quoteQuery.isLoading ? (
                <div className="space-y-3">
                  <LoadingBlock className="h-10 w-48" />
                  <LoadingBlock className="h-4 w-36" />
                </div>
              ) : quote ? (
                <>
                  <div
                    className="font-mono text-4xl tracking-[-0.07em] md:text-5xl"
                    data-testid="text-market-price"
                  >
                    {money(quote.price)}
                  </div>

                  <div
                    className={`mt-3 flex items-center gap-1 text-xs font-bold ${
                      isUp ? 'text-[#4b8b62]' : 'text-[#bc624d]'
                    }`}
                  >
                    {isUp ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4" />
                    )}

                    {quote.change >= 0 ? '+' : ''}
                    {quote.change.toFixed(2)} ({quote.change_percent.toFixed(2)}
                    %) today
                  </div>
                </>
              ) : (
                <SectionError
                  message="Couldn't load the latest price."
                  onRetry={() => quoteQuery.refetch()}
                />
              )}
            </div>

            {/* Tabs */}
            <div
              role="tablist"
              aria-label="Market views"
              className="mt-10 flex gap-2 border-b border-border"
            >
              {MARKET_TABS.map((tab) => {
                const selected = tab.id === activeTab;

                return (
                  <button
                    key={tab.id}
                    id={`market-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`market-panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`-mb-px border-b-2 px-4 pb-3 pt-1 text-xs font-bold transition ${
                      selected
                        ? 'border-primary text-primary'
                        : 'border-transparent text-muted-foreground hover:text-foreground'
                    }`}
                    data-testid={`tab-market-${tab.id}`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`market-panel-${activeTab}`}
              aria-labelledby={`market-tab-${activeTab}`}
              className="mt-6 min-h-[320px]"
            >
              {activeTab === 'chart' ? (
                historyQuery.isLoading ? (
                  <LoadingBlock className="h-72" />
                ) : chartValues.length > 0 ? (
                  <MarketChart values={chartValues} />
                ) : (
                  <SectionError
                    message={
                      historyQuery.isError
                        ? "Couldn't load price history."
                        : 'No price history available for this symbol.'
                    }
                    onRetry={
                      historyQuery.isError
                        ? () => historyQuery.refetch()
                        : undefined
                    }
                  />
                )
              ) : companyQuery.isLoading ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                    {Array.from({ length: 8 }).map((_, index) => (
                      <LoadingBlock key={index} className="h-[76px]" />
                    ))}
                  </div>
                  <LoadingBlock className="h-20" />
                </div>
              ) : company ? (
                <FundamentalsPanel key={symbol} data={company.data} />
              ) : (
                <SectionError
                  message="Couldn't load company details."
                  onRetry={() => companyQuery.refetch()}
                />
              )}
            </div>
          </section>

          {/* News */}
          <NewsPanel
            articles={newsQuery.data?.articles ?? []}
            isLoading={newsQuery.isLoading}
            isError={newsQuery.isError}
            onRetry={() => newsQuery.refetch()}
          />
        </div>
      </div>
    </div>
  );
}