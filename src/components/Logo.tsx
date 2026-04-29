import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className, withText = true }: { className?: string; withText?: boolean }) {
  return (
    <Link to="/" className={cn('flex items-center gap-2 group', className)}>
      <div className="relative">
        <div className="absolute inset-0 bg-primary/40 rounded-lg blur-md group-hover:bg-primary/60 transition-colors" />
        <div className="relative h-8 w-8 rounded-lg bg-gradient-primary flex items-center justify-center">
          <Shield className="h-4 w-4 text-primary-foreground" strokeWidth={2.5} />
        </div>
      </div>
      {withText && (
        <span className="text-lg font-bold tracking-tight">
          Invoice<span className="text-primary">IQ</span>
        </span>
      )}
    </Link>
  );
}
