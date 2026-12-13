/**
 * Plain pulsing placeholder. Unlike LoadingBlock it draws nothing inside,
 * so it can be sized to match any piece of content (a line of text, a
 * number, a badge...). Uses a theme-aware tint so it's visible on cards.
 */
export function Skeleton({ className = '' }: { className?: string }) {
    return (
      <div
        aria-hidden="true"
        className={`animate-pulse rounded-md bg-muted-foreground/10 ${className}`}
      />
    );
  }