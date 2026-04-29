import { Link } from 'react-router-dom';
import { Search, Filter, Plus } from 'lucide-react';
import { buyers, formatINR } from '@/lib/mock-data';
import { ReliabilityBadge } from '@/components/ReliabilityBadge';
import { Sparkline } from '@/components/Sparkline';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function BuyersPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Buyers</h1>
          <p className="text-sm text-muted-foreground mt-1">{buyers.length} buyers tracked · AI-scored across 6 months of payment behavior</p>
        </div>
        <Button className="bg-gradient-primary text-primary-foreground hover:opacity-90"><Plus className="h-4 w-4 mr-1" /> Add buyer</Button>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <div className="relative flex-1 min-w-[240px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search buyer name or GSTIN…" className="pl-9 bg-card/50" />
        </div>
        <Button variant="outline" size="sm"><Filter className="h-3.5 w-3.5 mr-1" /> Industry</Button>
        <Button variant="outline" size="sm"><Filter className="h-3.5 w-3.5 mr-1" /> Reliability</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {buyers.map(b => (
          <Link key={b.id} to={`/dashboard/buyers/${b.id}`} className="glass-card glass-card-hover p-5 group">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-elevated flex items-center justify-center font-bold text-lg text-muted-foreground group-hover:text-foreground transition-colors">{b.name[0]}</div>
                <div>
                  <div className="font-semibold group-hover:text-primary transition-colors">{b.name}</div>
                  <div className="text-xs text-muted-foreground">{b.industry} · {b.gstin.slice(0, 7)}…</div>
                </div>
              </div>
              <ReliabilityBadge score={b.reliability} />
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs mb-4">
              <div>
                <div className="text-muted-foreground uppercase tracking-widest text-[10px] mb-1">Avg delay</div>
                <div className="font-mono font-semibold text-sm">{b.avgDelayDays}d</div>
              </div>
              <div>
                <div className="text-muted-foreground uppercase tracking-widest text-[10px] mb-1">Open</div>
                <div className="font-mono font-semibold text-sm">{b.openInvoicesCount}</div>
              </div>
              <div>
                <div className="text-muted-foreground uppercase tracking-widest text-[10px] mb-1">At risk</div>
                <div className="font-mono font-semibold text-sm">{formatINR(b.predictedLateAmount)}</div>
              </div>
            </div>
            <div className="pt-3 border-t border-border/40 flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">6-mo delay trend</span>
              <Sparkline data={b.trend} inverted />
            </div>
            {b.retaliationRisk > 50 && (
              <div className="mt-3 px-3 py-2 rounded-lg bg-danger/10 text-danger text-xs flex items-center gap-2 border border-danger/20">
                <span className="h-1.5 w-1.5 rounded-full bg-danger animate-pulse" />
                {b.retaliationRisk}% retaliation risk detected
              </div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
