import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MessageSquare, Calendar, AlertTriangle, TrendingDown, Send, Sparkles } from 'lucide-react';
import { buyers, invoices, formatINR, formatINRFull } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ReliabilityBadge } from '@/components/ReliabilityBadge';
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function BuyerDetailPage() {
  const { id } = useParams();
  const buyer = buyers.find(b => b.id === id) ?? buyers[0];
  const buyerInvoices = invoices.filter(i => i.buyerId === buyer.id);

  const months = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'];
  const trendData = buyer.trend.map((d, i) => ({ month: months[i], delay: d }));
  const orderData = buyer.monthlyOrderVolume.map((v, i) => ({ month: months[i], orders: v }));
  const histogram = [
    { range: '0-15d', count: 12, color: 'hsl(var(--primary))' },
    { range: '16-30d', count: 8, color: 'hsl(var(--warning))' },
    { range: '31-60d', count: 14, color: 'hsl(var(--danger))' },
    { range: '60d+', count: buyer.reliability < 50 ? 9 : 2, color: 'hsl(var(--danger))' },
  ];

  const healthBadge = buyer.reliability >= 70 ? { text: 'Healthy', cls: 'bg-primary/15 text-primary border-primary/30' }
    : buyer.reliability >= 45 ? { text: 'Caution', cls: 'bg-warning/15 text-warning border-warning/30' }
    : { text: 'Critical', cls: 'bg-danger/15 text-danger border-danger/30' };

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      <Button variant="ghost" size="sm" asChild className="-ml-2">
        <Link to="/dashboard/buyers"><ArrowLeft className="h-4 w-4 mr-1" /> All buyers</Link>
      </Button>

      {/* Header */}
      <div className="glass-card p-6">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold text-2xl">{buyer.name[0]}</div>
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-2xl font-bold tracking-tight">{buyer.name}</h1>
                <span className={`text-xs font-semibold uppercase tracking-widest px-2 py-1 rounded border ${healthBadge.cls}`}>{healthBadge.text}</span>
              </div>
              <div className="text-sm text-muted-foreground mt-1">{buyer.industry} · GSTIN {buyer.gstin}</div>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Reliability</div>
              <ReliabilityBadge score={buyer.reliability} />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm"><MessageSquare className="h-3.5 w-3.5 mr-1.5" /> Message</Button>
              <Button variant="outline" size="sm"><Calendar className="h-3.5 w-3.5 mr-1.5" /> Meeting</Button>
              <Button size="sm" className="bg-danger text-danger-foreground hover:bg-danger/90"><AlertTriangle className="h-3.5 w-3.5 mr-1.5" /> Flag retaliation</Button>
            </div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="behavior" className="space-y-4">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="behavior">Payment Behavior</TabsTrigger>
          <TabsTrigger value="invoices">Open Invoices ({buyerInvoices.length})</TabsTrigger>
          <TabsTrigger value="comms">Communication Log</TabsTrigger>
          <TabsTrigger value="retaliation">Retaliation Monitor</TabsTrigger>
        </TabsList>

        <TabsContent value="behavior" className="space-y-4">
          <div className="grid lg:grid-cols-2 gap-4">
            <div className="glass-card p-5">
              <h3 className="font-semibold mb-1">Delay distribution</h3>
              <p className="text-xs text-muted-foreground mb-4">Across last 12 months of invoices</p>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={histogram}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} vertical={false} />
                  <XAxis dataKey="range" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 12 }} />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {histogram.map((h, i) => <rect key={i} fill={h.color} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="glass-card p-5">
              <h3 className="font-semibold mb-1">Delay trend (6 months)</h3>
              <p className="text-xs text-muted-foreground mb-4">Avg payment days past due</p>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 12 }} />
                  <Line type="monotone" dataKey="delay" stroke="hsl(var(--warning))" strokeWidth={2.5} dot={{ fill: 'hsl(var(--warning))', r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="glass-card p-5 flex items-start gap-4">
            <Sparkles className="h-5 w-5 text-accent mt-0.5" />
            <div>
              <p className="font-medium">AI insight</p>
              <p className="text-sm text-muted-foreground mt-1">
                {buyer.name} pays <span className="text-foreground font-mono">{buyer.avgDelayDays} days</span> on average — that is <span className="text-warning font-semibold">{Math.max(0, buyer.avgDelayDays - 18)} days slower</span> than the {buyer.industry} sector benchmark. Delays spike around financial year-end (March) and festival season (September).
              </p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="invoices">
          <div className="glass-card overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-widest text-muted-foreground border-b border-border/40">
                  <th className="text-left px-5 py-3 font-medium">Invoice</th>
                  <th className="text-right px-3 py-3 font-medium">Amount</th>
                  <th className="text-right px-3 py-3 font-medium">Due</th>
                  <th className="text-right px-3 py-3 font-medium">On-time prob</th>
                  <th className="text-right px-5 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {buyerInvoices.map(inv => (
                  <tr key={inv.id} className="border-b border-border/30 last:border-0 hover:bg-elevated/40">
                    <td className="px-5 py-3 font-mono">{inv.invoiceNumber}</td>
                    <td className="px-3 py-3 text-right font-mono tabular-nums">{formatINRFull(inv.amount)}</td>
                    <td className="px-3 py-3 text-right font-mono">{inv.dueDate}</td>
                    <td className="px-3 py-3 text-right">
                      <span className={`font-mono font-semibold ${inv.onTimeProbability > 70 ? 'text-primary' : inv.onTimeProbability > 40 ? 'text-warning' : 'text-danger'}`}>
                        {inv.onTimeProbability}%
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Button size="sm" variant="ghost" className="h-7 text-xs">Discount</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        <TabsContent value="comms">
          <div className="glass-card p-6 space-y-5">
            <div className="space-y-4">
              {[
                { date: '12 Apr', type: 'Email', text: 'Auto-sent gentle payment reminder for INV-2812.' },
                { date: '5 Apr', type: 'Legal', text: 'Section 43B(h) notice delivered via registered email.' },
                { date: '28 Mar', type: 'Call', text: 'Spoke with AP team — promised payment by 10 Apr.' },
                { date: '15 Mar', type: 'Email', text: 'Firm reminder sent. No response.' },
              ].map((c, i) => (
                <div key={i} className="flex gap-4">
                  <div className="text-xs font-mono text-muted-foreground w-16 pt-0.5">{c.date}</div>
                  <div className="flex-1 pb-4 border-b border-border/30 last:border-0">
                    <span className="text-[10px] uppercase tracking-widest px-1.5 py-0.5 rounded bg-elevated text-muted-foreground">{c.type}</span>
                    <p className="text-sm mt-1.5">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="glass-card p-4 bg-accent/5 border-accent/20">
              <div className="flex items-center gap-2 mb-2"><Sparkles className="h-4 w-4 text-accent" /><span className="font-semibold text-sm">AI summary</span></div>
              <p className="text-sm text-muted-foreground">Last 3 reminders ignored. Legal escalation recommended within 7 days.</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1"><Sparkles className="h-3.5 w-3.5 mr-1.5" /> Draft with AI</Button>
              <Button className="flex-1 bg-gradient-primary text-primary-foreground"><Send className="h-3.5 w-3.5 mr-1.5" /> Send message</Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="retaliation">
          <div className="grid lg:grid-cols-3 gap-4">
            <div className="glass-card p-5 lg:col-span-2">
              <h3 className="font-semibold mb-1">Order volume (6 months)</h3>
              <p className="text-xs text-muted-foreground mb-4">Watching for sudden drops post-legal action</p>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={orderData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 12 }} />
                  <Bar dataKey="orders" fill="hsl(var(--reliability))" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="glass-card p-5 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <TrendingDown className="h-5 w-5 text-danger" />
                <h3 className="font-semibold">Retaliation risk</h3>
              </div>
              <div className="font-mono text-5xl font-bold text-danger mb-1 tabular-nums">{buyer.retaliationRisk}%</div>
              <p className="text-xs text-muted-foreground mb-4">probability detected by AI</p>
              {buyer.retaliationRisk > 50 ? (
                <p className="text-sm text-muted-foreground mb-4">Order volume dropped sharply after recent legal action. Auto-generate evidence dossier and Samadhaan complaint.</p>
              ) : (
                <p className="text-sm text-muted-foreground mb-4">No retaliation pattern detected. Order volume stable.</p>
              )}
              <Button className="mt-auto bg-danger text-danger-foreground hover:bg-danger/90">Generate Samadhaan complaint</Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
