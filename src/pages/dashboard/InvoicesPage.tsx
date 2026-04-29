import { Upload, FileText, Sparkles } from 'lucide-react';
import { invoices, formatINRFull } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const riskTone: Record<string, string> = {
  low: 'bg-primary/15 text-primary border-primary/30',
  medium: 'bg-accent/15 text-accent border-accent/30',
  high: 'bg-warning/15 text-warning border-warning/30',
  critical: 'bg-danger/15 text-danger border-danger/30',
};

export default function InvoicesPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Invoices</h1>
        <p className="text-sm text-muted-foreground mt-1">Drop invoices below — AI extracts buyer, amount, due date, and predicts payment risk.</p>
      </div>

      <div className="glass-card p-8 border-2 border-dashed border-border hover:border-primary/50 transition-colors text-center">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-4">
          <Upload className="h-6 w-6" />
        </div>
        <h3 className="font-semibold text-lg mb-1">Drop invoice files here</h3>
        <p className="text-sm text-muted-foreground mb-4">PDF, JPG, PNG, Excel · or upload a ZIP for bulk import</p>
        <Button className="bg-gradient-primary text-primary-foreground hover:opacity-90">Choose files</Button>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="px-5 py-4 border-b border-border/40 flex items-center justify-between">
          <h2 className="font-semibold">All invoices ({invoices.length})</h2>
          <div className="text-xs text-muted-foreground">Sorted by predicted risk</div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-widest text-muted-foreground border-b border-border/40">
                <th className="text-left px-5 py-3 font-medium">Invoice</th>
                <th className="text-left px-3 py-3 font-medium">Buyer</th>
                <th className="text-right px-3 py-3 font-medium">Amount</th>
                <th className="text-right px-3 py-3 font-medium">Due date</th>
                <th className="text-right px-3 py-3 font-medium">Days left</th>
                <th className="text-right px-3 py-3 font-medium">On-time</th>
                <th className="text-left px-3 py-3 font-medium">Risk</th>
                <th className="text-left px-3 py-3 font-medium">AI suggestion</th>
                <th className="text-right px-5 py-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {[...invoices].sort((a, b) => a.onTimeProbability - b.onTimeProbability).map(inv => {
                const suggestion =
                  inv.risk === 'critical' ? 'Discount on TReDS now' :
                  inv.risk === 'high' ? 'Send firm reminder' :
                  inv.risk === 'medium' ? 'Monitor closely' :
                  'No action needed';
                return (
                  <tr key={inv.id} className="border-b border-border/30 last:border-0 hover:bg-elevated/40 group">
                    <td className="px-5 py-3 font-mono"><FileText className="h-3.5 w-3.5 inline mr-1.5 text-muted-foreground" />{inv.invoiceNumber}</td>
                    <td className="px-3 py-3 text-muted-foreground">{inv.buyerName}</td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums">{formatINRFull(inv.amount)}</td>
                    <td className="px-3 py-3 text-right font-mono text-muted-foreground">{inv.dueDate}</td>
                    <td className={cn('px-3 py-3 text-right font-mono tabular-nums', inv.daysUntilDue < 0 ? 'text-danger' : inv.daysUntilDue < 7 ? 'text-warning' : 'text-muted-foreground')}>
                      {inv.daysUntilDue >= 0 ? `${inv.daysUntilDue}d` : `${Math.abs(inv.daysUntilDue)}d late`}
                    </td>
                    <td className="px-3 py-3 text-right font-mono font-semibold tabular-nums">{inv.onTimeProbability}%</td>
                    <td className="px-3 py-3">
                      <span className={cn('text-[10px] uppercase tracking-widest px-2 py-0.5 rounded border font-semibold', riskTone[inv.risk])}>{inv.risk}</span>
                    </td>
                    <td className="px-3 py-3 text-xs text-muted-foreground"><Sparkles className="h-3 w-3 inline mr-1 text-accent" />{suggestion}</td>
                    <td className="px-5 py-3 text-right">
                      <Button size="sm" variant="ghost" className="h-7 text-xs opacity-0 group-hover:opacity-100 transition-opacity">Act</Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
