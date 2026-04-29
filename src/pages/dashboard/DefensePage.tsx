import { Plus, ShieldCheck, Gavel, Banknote, FileWarning, Filter } from 'lucide-react';
import { defenseActions, formatINRFull } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const typeIcon = { Legal: Gavel, Financial: Banknote, Escalation: FileWarning } as const;
const statusTone: Record<string, string> = {
  Scheduled: 'bg-accent/15 text-accent border-accent/30',
  'In Progress': 'bg-warning/15 text-warning border-warning/30',
  Completed: 'bg-primary/15 text-primary border-primary/30',
};

export default function DefensePage() {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Defense Center</h1>
          <p className="text-sm text-muted-foreground mt-1">Every protective action — automated or manual — in one place.</p>
        </div>
        <Button className="bg-gradient-primary text-primary-foreground hover:opacity-90"><Plus className="h-4 w-4 mr-1" /> New defense</Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Total this month', value: '4', icon: ShieldCheck },
          { label: 'Legal warnings', value: '3', icon: Gavel },
          { label: 'Financial moves', value: '2', icon: Banknote },
          { label: 'Escalations', value: '1', icon: FileWarning },
        ].map(s => (
          <div key={s.label} className="glass-card p-5">
            <s.icon className="h-4 w-4 text-muted-foreground mb-2" />
            <div className="font-mono text-3xl font-bold">{s.value}</div>
            <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm"><Filter className="h-3.5 w-3.5 mr-1" /> Type</Button>
        <Button variant="outline" size="sm"><Filter className="h-3.5 w-3.5 mr-1" /> Status</Button>
        <Button variant="outline" size="sm"><Filter className="h-3.5 w-3.5 mr-1" /> Date</Button>
      </div>

      <div className="space-y-3">
        {defenseActions.map(a => {
          const Icon = typeIcon[a.type];
          return (
            <div key={a.id} className="glass-card p-5 flex items-start gap-4">
              <div className={cn('h-10 w-10 rounded-xl flex items-center justify-center shrink-0',
                a.type === 'Legal' ? 'bg-warning/10 text-warning' : a.type === 'Financial' ? 'bg-primary/10 text-primary' : 'bg-danger/10 text-danger')}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h3 className="font-semibold">{a.title}</h3>
                  <span className={cn('text-[10px] uppercase tracking-widest px-1.5 py-0.5 rounded border', statusTone[a.status])}>{a.status}</span>
                  <span className="text-[10px] uppercase tracking-widest px-1.5 py-0.5 rounded bg-elevated text-muted-foreground">{a.trigger}</span>
                </div>
                <p className="text-sm text-muted-foreground">{a.buyer} · {a.date}</p>
                {a.outcome && <p className="text-sm text-foreground/80 mt-2">→ {a.outcome}</p>}
              </div>
              {a.cost !== undefined && a.cost > 0 && (
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Cost</div>
                  <div className="font-mono font-semibold">{formatINRFull(a.cost)}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
