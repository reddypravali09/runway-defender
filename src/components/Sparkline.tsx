import { cn } from '@/lib/utils';

interface SparklineProps {
  data: number[];
  color?: string;
  className?: string;
  height?: number;
  width?: number;
  inverted?: boolean; // when true, lower values = good
}

export function Sparkline({ data, color = 'hsl(var(--primary))', className, height = 32, width = 100, inverted }: SparklineProps) {
  if (!data.length) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const step = width / (data.length - 1);
  const points = data.map((v, i) => `${i * step},${height - ((v - min) / range) * height}`).join(' ');

  const last = data[data.length - 1];
  const first = data[0];
  const trendUp = last > first;
  const isGood = inverted ? !trendUp : trendUp;
  const strokeColor = isGood ? 'hsl(var(--primary))' : 'hsl(var(--danger))';

  return (
    <svg width={width} height={height} className={cn('overflow-visible', className)}>
      <defs>
        <linearGradient id={`spark-${color.replace(/\W/g, '')}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.3" />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline
        points={`0,${height} ${points} ${width},${height}`}
        fill={`url(#spark-${color.replace(/\W/g, '')})`}
      />
      <polyline points={points} fill="none" stroke={strokeColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
