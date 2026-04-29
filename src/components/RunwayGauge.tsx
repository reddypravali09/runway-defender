import { cn } from '@/lib/utils';

interface RunwayGaugeProps {
  days: number;
  size?: number;
  className?: string;
}

export function RunwayGauge({ days, size = 220, className }: RunwayGaugeProps) {
  const max = 60;
  const pct = Math.max(0, Math.min(1, days / max));
  const radius = size / 2 - 14;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - pct);

  const color =
    days < 15 ? 'hsl(var(--danger))' : days < 30 ? 'hsl(var(--warning))' : 'hsl(var(--primary))';
  const colorClass =
    days < 15 ? 'text-danger' : days < 30 ? 'text-warning' : 'text-primary';

  return (
    <div className={cn('relative inline-flex items-center justify-center', className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          stroke="hsl(var(--border))" strokeWidth={10} fill="none" opacity={0.4}
        />
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          stroke={color} strokeWidth={10} fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.16,1,0.3,1), stroke 0.4s' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className={cn('font-mono font-bold tabular-nums', colorClass)} style={{ fontSize: size * 0.28 }}>
          {Math.round(days)}
        </div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">days runway</div>
      </div>
    </div>
  );
}
