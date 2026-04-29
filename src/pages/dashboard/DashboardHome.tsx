import { Link } from 'react-router-dom';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, ReferenceLine } from 'recharts';
import { TrendingDown, TrendingUp, ShieldAlert, Sparkles, ArrowRight, AlertTriangle, CheckCircle2, Clock, Zap, Info, ArrowUpRight } from 'lucide-react';
import { aggregateMetrics, aiInsights, buyers, cashFlowProjection, financingOffers, formatINR, upcomingTimeline } from '@/lib/mock-data';
import { RunwayGauge } from '@/components/RunwayGauge';
import { AnimatedNumber } from '@/components/AnimatedNumber';
import { Sparkline } from '@/components/Sparkline';
import { ReliabilityBadge } from '@/components/ReliabilityBadge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const insightStyles = {
  warning: { icon: AlertTriangle, color: 'text-warning', border: 'border-l-warning' },
  action: { icon: Zap, color: 'text-danger', border: 'border-l-danger' },
  opportunity: { icon: Sparkles, color: 'text-primary', border: 'border-l-primary' },
  info: { icon: Info, color: 'text-accent', border: 'border-l-accent' },
} as const;

export default function DashboardHome() {
  const buyerHealth = aggregateMetrics.buyerHealthScore;
  const atRiskPct = (aggregateMetrics.atRiskRevenue / aggregateMetrics.monthlyRevenue) * 100;
  const topAtRiskBuyers = [...buyers].sort((a, b) => b.predictedLateAmount - a.predictedLateAmount).slice(0, 3);

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Row 1: Critical metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Survival runway hero */}
        <div className="glass-card p-6 lg:col-span-1 flex flex-col items-center text-center animate-fade-in">
          <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Survival Runway</div>
          <RunwayGauge days={aggregateMetrics.survivalRunwayDays} size={180} />
          <div className="text-xs text-muted-foreground mt-3 leading-relaxed">
            Based on predicted late payments<br />+ ₹{(145000 / 1000).toFixed(0)}K fixed costs/month
          </div>
        </div>

        {/* At-risk revenue */}
        <div className="glass-card p-6 flex flex-col animate-fade-in" style={{ animationDelay: '60ms', animationFillMode: 'backwards' }}>
          <div className="flex items-start justify-between mb-3">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">At-Risk Revenue</div>
            <TrendingUp className="h-4 w-4 text-danger" />
          </div>
          <div className="font-mono text-3xl font-bold mb-1">
            <AnimatedNumber value={aggregateMetrics.atRiskRevenue} format={n => formatINR(n)} />
          </div>
          <div className="text-xs text-muted-foreground mb-4">{atRiskPct.toFixed(1)}% of monthly revenue</div>
          <div className="h-1.5 rounded-full bg-elevated overflow-hidden mb-4">
            <div className="h-full bg-gradient-danger rounded-full transition-all duration-700" style={{ width: `${Math.min(atRiskPct, 100)}%` }} />
          </div>
          <div className="space-y-1.5 mt-auto">
            {topAtRiskBuyers.map(b => (
              <div key={b.id} className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground truncate">{b.name}</span>
                <span className="font-mono tabular-nums">{formatINR(b.predictedLateAmount)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Buyer health */}
        <div className="glass-card p-6 flex flex-col items-center text-center animate-fade-in" style={{ animationDelay: '120ms', animationFillMode: 'backwards' }}>
          <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Buyer Health</div>
          <div className="relative">
            <svg width={140} height={140} className="-rotate-90">
              <circle cx={70} cy={70} r={58} stroke="hsl(var(--border))" strokeWidth={8} fill="none" opacity={0.4} />
              <circle cx={70} cy={70} r={58} stroke="hsl(var(--reliability))" strokeWidth={8} fill="none"
                strokeDasharray={2 * Math.PI * 58}
                strokeDashoffset={2 * Math.PI * 58 * (1 - buyerHealth / 100)}
                strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 1s' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="font-mono text-3xl font-bold tabular-nums">{buyerHealth}<span className="text-sm text-muted-foreground">/100</span></div>
              <div className="text-xs text-muted-foreground">Aggregate</div>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs text-danger mt-3 font-medium">
            <TrendingDown className="h-3 w-3" /> {Math.abs(aggregateMetrics.buyerHealthTrend)}% from last month
          </div>
        </div>

        {/* Active defenses */}
        <div className="glass-card p-6 flex flex-col animate-fade-in" style={{ animationDelay: '180ms', animationFillMode: 'backwards' }}>
          <div className="flex items-start justify-between mb-3">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Active Defenses</div>
            <ShieldAlert className="h-4 w-4 text-primary" />
          </div>
          <div className="font-mono text-3xl font-bold mb-4">{aggregateMetrics.activeDefensesCount}<span className="text-sm text-muted-foreground"> this month</span></div>
          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between"><span className="text-muted-foreground text-xs">Legal warnings</span><span className="font-mono">{aggregateMetrics.legalWarningsSent}</span></div>
            <div className="flex items-center justify-between"><span className="text-muted-foreground text-xs">Invoices discounted</span><span className="font-mono">{aggregateMetrics.invoicesDiscounted}</span></div>
            <div className="flex items-center justify-between"><span className="text-muted-foreground text-xs">Retaliation flags</span><span className="font-mono text-warning">{aggregateMetrics.retaliationFlags}</span></div>
          </div>
          <Button asChild variant="outline" size="sm" className="mt-4 w-full">
            <Link to="/dashboard/defense">Open Defense Center <ArrowRight className="h-3 w-3 ml-1" /></Link>
          </Button>
        </div>
      </div>

      {/* Row 2: AI Insights */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-accent" />
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">AI Insights Feed</h2>
          </div>
          <span className="text-xs text-muted-foreground">{aiInsights.length} new</span>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 snap-x scroll-pl-1 -mx-1 px-1">
          {aiInsights.map((ins, i) => {
            const s = insightStyles[ins.type];
            return (
              <div key={ins.id}
                className={cn('glass-card glass-card-hover p-5 min-w-[340px] max-w-[340px] snap-start border-l-4 animate-slide-in-right', s.border)}
                style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'backwards' }}
              >
                <div className="flex items-start justify-between mb-2">
                  <s.icon className={cn('h-5 w-5', s.color)} />
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{ins.timestamp}</span>
                </div>
                <h3 className="font-semibold text-sm mb-2 leading-snug">{ins.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">{ins.description}</p>
                {ins.cta && (
                  <div className="flex items-center gap-2">
                    <Button size="sm" className="h-8 text-xs bg-gradient-primary text-primary-foreground hover:opacity-90">
                      {ins.cta} <ArrowUpRight className="h-3 w-3 ml-1" />
                    </Button>
                    <Button size="sm" variant="ghost" className="h-8 text-xs text-muted-foreground">Dismiss</Button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Row 3: Buyer table */}
      <div className="glass-card overflow-hidden">
        <div className="p-5 border-b border-border/40 flex items-center justify-between">
          <div>
            <h2 className="font-semibold">Buyer Reliability</h2>
            <p className="text-xs text-muted-foreground mt-0.5">Sorted by risk. Click any buyer to drill in.</p>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link to="/dashboard/buyers">View all <ArrowRight className="h-3 w-3 ml-1" /></Link>
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-widest text-muted-foreground border-b border-border/40">
                <th className="text-left font-medium px-5 py-3">Buyer</th>
                <th className="text-left font-medium px-3 py-3">Reliability</th>
                <th className="text-right font-medium px-3 py-3">Avg Delay</th>
                <th className="text-left font-medium px-3 py-3">6-mo trend</th>
                <th className="text-right font-medium px-3 py-3">Open</th>
                <th className="text-right font-medium px-3 py-3">Predicted Late</th>
                <th className="text-right font-medium px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[...buyers].sort((a, b) => a.reliability - b.reliability).map(b => (
                <tr key={b.id} className={cn(
                  'border-b border-border/30 last:border-0 hover:bg-elevated/40 transition-colors group',
                  b.reliability < 40 && 'bg-danger/5',
                )}>
                  <td className="px-5 py-3">
                    <Link to={`/dashboard/buyers/${b.id}`} className="flex items-center gap-3 group/link">
                      <div className="h-9 w-9 rounded-lg bg-elevated flex items-center justify-center font-bold text-sm text-muted-foreground group-hover/link:text-foreground">{b.name[0]}</div>
                      <div>
                        <div className="font-medium group-hover/link:text-primary transition-colors">{b.name}</div>
                        <div className="text-xs text-muted-foreground">{b.industry}</div>
                      </div>
                    </Link>
                  </td>
                  <td className="px-3 py-3"><ReliabilityBadge score={b.reliability} /></td>
                  <td className="px-3 py-3 text-right font-mono tabular-nums">{b.avgDelayDays}d</td>
                  <td className="px-3 py-3"><Sparkline data={b.trend} inverted height={28} width={80} /></td>
                  <td className="px-3 py-3 text-right font-mono tabular-nums">{b.openInvoicesCount}</td>
                  <td className="px-3 py-3 text-right font-mono tabular-nums">{formatINR(b.predictedLateAmount)}</td>
                  <td className="px-5 py-3 text-right">
                    <div className="inline-flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button size="sm" variant="ghost" className="h-7 px-2 text-xs">Warn</Button>
                      <Button size="sm" variant="ghost" className="h-7 px-2 text-xs">Discount</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Row 4: Cash flow + timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="glass-card p-5 lg:col-span-3">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="font-semibold">90-Day Cash Flow Projection</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Solid: expected · Dashed: AI predicted · Red zone: below fixed costs</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-primary" /> Expected</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-warning" /> Predicted</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={cashFlowProjection}>
              <defs>
                <linearGradient id="areaExpected" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="areaPredicted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--warning))" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="hsl(var(--warning))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} vertical={false} />
              <XAxis dataKey="day" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={(d) => `D${d}`} />
              <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} />
              <Tooltip
                contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 12, fontSize: 12 }}
                formatter={(v: number, name) => [formatINR(v), name]}
                labelFormatter={(l) => `Day ${l}`}
              />
              <ReferenceLine y={145000} stroke="hsl(var(--danger))" strokeDasharray="4 4" strokeWidth={1.5} label={{ value: 'Fixed costs', fill: 'hsl(var(--danger))', fontSize: 10, position: 'right' }} />
              <Area type="monotone" dataKey="expected" stroke="hsl(var(--primary))" strokeWidth={2} fill="url(#areaExpected)" />
              <Area type="monotone" dataKey="predicted" stroke="hsl(var(--warning))" strokeWidth={2} strokeDasharray="5 4" fill="url(#areaPredicted)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-5 lg:col-span-2">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="font-semibold">Upcoming Actions</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Auto-scheduled defense plays</p>
            </div>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="relative">
            <div className="absolute left-[15px] top-2 bottom-2 w-px bg-border" />
            <div className="space-y-4">
              {upcomingTimeline.map((t, i) => {
                const tone = t.type === 'Legal' ? 'text-warning bg-warning/15' : t.type === 'Financial' ? 'text-primary bg-primary/15' : 'text-danger bg-danger/15';
                return (
                  <div key={i} className="flex items-start gap-4 relative">
                    <div className={cn('h-8 w-8 rounded-full flex items-center justify-center shrink-0 border border-border bg-card', tone)}>
                      <span className="font-mono text-xs font-bold">{t.day}d</span>
                    </div>
                    <div className="flex-1 pt-1">
                      <p className="text-sm font-medium leading-snug">{t.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={cn('text-[10px] uppercase tracking-widest px-1.5 py-0.5 rounded', tone)}>{t.type}</span>
                        <span className="text-[10px] text-muted-foreground uppercase tracking-widest">{t.status}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Row 5: Financing rescue cards */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Quick Rescue Options</h2>
          <Button variant="ghost" size="sm" asChild className="text-xs">
            <Link to="/dashboard/finance">Compare all <ArrowRight className="h-3 w-3 ml-1" /></Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {financingOffers.map(o => (
            <div key={o.id} className="glass-card glass-card-hover p-5 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono uppercase tracking-widest px-2 py-0.5 rounded border" style={{ color: o.brandColor, borderColor: `${o.brandColor}40` }}>
                  {o.type}
                </span>
                <CheckCircle2 className="h-4 w-4 text-primary" />
              </div>
              <div className="font-semibold mb-1">{o.provider}</div>
              <p className="text-xs text-muted-foreground mb-4 leading-relaxed">{o.description}</p>
              <div className="grid grid-cols-2 gap-2 text-xs mb-4 mt-auto">
                <div>
                  <div className="text-muted-foreground uppercase tracking-widest text-[10px] mb-0.5">Amount</div>
                  <div className="font-mono font-semibold">{o.amount > 0 ? formatINR(o.amount) : '—'}</div>
                </div>
                <div>
                  <div className="text-muted-foreground uppercase tracking-widest text-[10px] mb-0.5">Cost</div>
                  <div className="font-mono font-semibold">{o.cost}</div>
                </div>
                <div className="col-span-2">
                  <div className="text-muted-foreground uppercase tracking-widest text-[10px] mb-0.5">Speed</div>
                  <div className="font-mono font-semibold">{o.speed}</div>
                </div>
              </div>
              <Button size="sm" className="w-full">One-click apply</Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
