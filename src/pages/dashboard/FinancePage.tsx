import { financingOffers, formatINR } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Zap, Clock } from 'lucide-react';

export default function FinancePage() {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Financing Marketplace</h1>
        <p className="text-sm text-muted-foreground mt-1">Pre-approved offers from TReDS exchanges, NBFCs, and insurers — pre-filled with your KYC.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
        {financingOffers.map(o => (
          <div key={o.id} className="glass-card glass-card-hover p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest px-2 py-1 rounded border" style={{ color: o.brandColor, borderColor: `${o.brandColor}40` }}>{o.type}</span>
                <h3 className="font-bold text-xl mt-2">{o.provider}</h3>
              </div>
              <CheckCircle2 className="h-5 w-5 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground mb-5">{o.description}</p>
            <div className="grid grid-cols-3 gap-3 mb-5 pb-5 border-b border-border/40">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">Amount</div>
                <div className="font-mono font-bold">{o.amount > 0 ? formatINR(o.amount) : '—'}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1 flex items-center gap-1">Cost</div>
                <div className="font-mono font-bold">{o.cost}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1 flex items-center gap-1"><Clock className="h-3 w-3" /> Speed</div>
                <div className="font-mono font-bold">{o.speed}</div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1">Compare</Button>
              <Button className="flex-1 bg-gradient-primary text-primary-foreground hover:opacity-90"><Zap className="h-3.5 w-3.5 mr-1.5" /> Apply now</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
