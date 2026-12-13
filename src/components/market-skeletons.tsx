import { Skeleton } from '@/components/skeleton';

/** Same footprint as the price (text-5xl) + the "change today" line. */
export function PriceSkeleton() {
  return (
    <div role="status" aria-label="Loading price" data-testid="status-loading">
      <Skeleton className="h-9 w-48 rounded-lg md:h-12 md:w-60" />
      <Skeleton className="mt-3 h-4 w-44" />
    </div>
  );
}

/** Axis labels, dashed grid lines and a faint price line, like the real chart. */
export function ChartSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading price chart"
      className="flex h-72 w-full gap-3"
      data-testid="status-loading"
    >
      <div className="flex flex-col justify-between py-1">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} className="h-3 w-9" />
        ))}
      </div>

      <div className="relative flex-1">
        <div className="absolute inset-0 flex flex-col justify-between py-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="border-t border-dashed border-border" />
          ))}
        </div>

        <svg
          viewBox="0 0 400 200"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full animate-pulse text-muted-foreground/20"
        >
          <path
            d="M0,150 C20,138 30,118 50,124 S80,92 100,96 S130,62 150,72 S190,112 210,102 S250,52 280,62 S330,34 360,46 L400,36"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </div>
  );
}

/** 8 stat tiles (label + value) and the About paragraph, same grid as the real panel. */
export function FundamentalsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading company fundamentals"
      data-testid="status-loading"
    >
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="rounded-xl bg-muted/50 p-4">
            <Skeleton className="h-2.5 w-16" />
            <Skeleton className="mt-3 h-4 w-24" />
          </div>
        ))}
      </div>

      <div className="mt-6 border-t border-border pt-5">
        <Skeleton className="h-2.5 w-12" />

        <div className="mt-3.5 space-y-2.5">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-2/3" />
        </div>
      </div>
    </div>
  );
}