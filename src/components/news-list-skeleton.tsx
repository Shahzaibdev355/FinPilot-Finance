import { Skeleton } from '@/components/skeleton';

/** Rows shaped like NewsArticleItem: source line, 2-line title, 2-line summary. */
export function NewsListSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <ul
      role="status"
      aria-label="Loading news"
      className="divide-y divide-border"
      data-testid="status-loading"
    >
      {Array.from({ length: rows }).map((_, index) => (
        <li key={index} className="px-6 py-6 md:px-8">
          <Skeleton className="h-2.5 w-44" />

          <div className="mt-3.5 space-y-2">
            <Skeleton className="h-4 w-full max-w-2xl" />
            <Skeleton className="h-4 w-2/3 max-w-xl" />
          </div>

          <div className="mt-3.5 space-y-2">
            <Skeleton className="h-3 w-full max-w-3xl" />
            <Skeleton className="h-3 w-4/5 max-w-2xl" />
          </div>
        </li>
      ))}
    </ul>
  );
}