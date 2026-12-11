import type { NewsSentimentLabel } from '@/features/news/types/news.types';

const STYLES: Record<NewsSentimentLabel, { chip: string; dot: string }> = {
  Bullish: { chip: 'bg-[#e3f1e8] text-[#2f6e48]', dot: 'bg-[#2f6e48]' },
  'Somewhat-Bullish': {
    chip: 'bg-[#eef6f0] text-[#3d7a54]',
    dot: 'bg-[#5e9b77]',
  },
  Neutral: { chip: 'bg-muted text-muted-foreground', dot: 'bg-[#8a9799]' },
  'Somewhat-Bearish': {
    chip: 'bg-[#fdf1e3] text-[#8f5a14]',
    dot: 'bg-[#d98a2b]',
  },
  Bearish: { chip: 'bg-[#fbebe7] text-[#a4472f]', dot: 'bg-[#bc624d]' },
};

export function SentimentBadge({
  label,
  score,
}: {
  label: NewsSentimentLabel | null;
  score: number | null;
}) {
  if (!label) return null;

  const style = STYLES[label];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${style.chip}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${style.dot}`}
      />

      {label.replace('-', ' ')}

      {score !== null ? (
        <span className="font-mono text-[10px] font-medium opacity-80">
          {score > 0 ? '+' : ''}
          {score.toFixed(2)}
        </span>
      ) : null}
    </span>
  );
}