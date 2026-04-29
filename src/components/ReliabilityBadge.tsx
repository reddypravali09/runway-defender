import { cn } from '@/lib/utils';

interface ReliabilityBadgeProps {
  score: number;
  className?: string;
  size?: 'sm' | 'md';
}

export function ReliabilityBadge({ score, className, size = 'md' }: ReliabilityBadgeProps) {
  const variant =
    score >= 75 ? 'good' : score >= 50 ? 'ok' : score >= 35 ? 'warn' : 'bad';
  const styles = {
    good: 'bg-primary/15 text-primary border-primary/30',
    ok: 'bg-accent/15 text-accent border-accent/30',
    warn: 'bg-warning/15 text-warning border-warning/30',
    bad: 'bg-danger/15 text-danger border-danger/30',
  } as const;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border font-mono font-semibold tabular-nums',
        styles[variant],
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-sm',
        className,
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', `bg-current`)} />
      {score}
    </span>
  );
}
