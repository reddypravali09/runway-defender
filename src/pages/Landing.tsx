import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Brain, Gavel, Banknote, AlertTriangle, TrendingUp, Zap, FileCheck, Star, Check, Play, Lock, IndianRupee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/Logo';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { aggregateMetrics, formatINR } from '@/lib/mock-data';
import { AnimatedNumber } from '@/components/AnimatedNumber';

const layers = [
  { num: '01', icon: Brain, color: 'text-accent', bg: 'bg-accent/10', title: 'Predictive Layer', desc: 'AI forecasts buyer payment delays 30-60 days in advance using behaviour patterns + sector signals.' },
  { num: '02', icon: Gavel, color: 'text-warning', bg: 'bg-warning/10', title: 'Legal Defense', desc: 'Auto-drafts Section 43B(h) notices, MSME Samadhaan complaints, and tracks retaliation.' },
  { num: '03', icon: Banknote, color: 'text-primary', bg: 'bg-primary/10', title: 'Financial Rescue', desc: 'One-click TReDS discounting, NBFC pre-approvals, and receivables insurance — before crisis hits.' },
  { num: '04', icon: ShieldCheck, color: 'text-reliability', bg: 'bg-reliability/10', title: 'Retaliation Shield', desc: 'Detects sudden order drops post-legal action and auto-builds evidence dossiers.' },
];

const testimonials = [
  { name: 'Rajesh Mehta', biz: 'Mehta Textiles, Surat', text: 'Spotted a Reliance delay 6 weeks early. Discounted on TReDS instead of taking a 36% NBFC loan. Saved ₹4.2L in interest.' },
  { name: 'Priya Iyer', biz: 'Iyer Components, Pune', text: 'The runway gauge is my morning coffee. I sleep better knowing the AI is watching every buyer.' },
  { name: 'Amit Shah', biz: 'Shah Packaging, Ahmedabad', text: 'Auto-sent Samadhaan complaint when D-Mart delayed by 65 days. Got paid in 11 days. Game changer.' },
];

const faqs = [
  { q: 'Will my buyer know I\'m using InvoiceIQ?', a: 'No. All predictions and internal alerts are private. Legal letters are sent only when you approve them, and they look identical to standard demand notices from your CA.' },
  { q: 'Is my financial data safe?', a: 'Yes. We are ISO 27001 certified and fully DPDP Act compliant. Bank data is read-only via the RBI-approved Account Aggregator framework. Nothing leaves India.' },
  { q: 'What if I don\'t understand the AI predictions?', a: 'Every prediction has a one-line "what to do" recommendation in plain Hindi-English. If runway hits red, the app tells you exactly which lever to pull.' },
  { q: 'Can this replace my CA?', a: 'No, and we don\'t try to. Your CA handles compliance and tax. InvoiceIQ handles cash flow defense — the gap most CAs don\'t cover.' },
  { q: 'What happens if the buyer retaliates?', a: 'Our retaliation monitor flags sudden order drops and auto-builds an evidence dossier with timestamps, communications, and order patterns — ready to file with MSME Samadhaan.' },
  { q: 'How fast can I start?', a: 'Sign up with GSTIN takes 3 minutes. Connect Tally or upload past invoices — first predictions in under 10 minutes.' },
  { q: 'Is the free tier really free forever?', a: 'Yes. Up to 5 buyers, basic predictions, and manual legal letters. Pay only when you need automation or unlimited buyers.' },
  { q: 'Do you integrate with Tally / Zoho Books?', a: 'Yes. Native Tally Prime and Zoho Books integrations. QuickBooks and Vyapar coming soon.' },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/40">
        <div className="container mx-auto flex h-16 items-center justify-between">
          <Logo />
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#problem" className="hover:text-foreground transition-colors">The Problem</a>
            <a href="#layers" className="hover:text-foreground transition-colors">How it Works</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
              <Link to="/dashboard">Sign in</Link>
            </Button>
            <Button size="sm" asChild className="bg-gradient-primary text-primary-foreground hover:opacity-90">
              <Link to="/dashboard">Start free <ArrowRight className="ml-1 h-3.5 w-3.5" /></Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0 grid-pattern opacity-60" />
        <div className="container mx-auto relative">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card/50 backdrop-blur text-xs text-muted-foreground mb-8">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              Built for India's ₹7.34 lakh crore delayed payment crisis
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tighter text-balance mb-6">
              Stop chasing payments.<br />
              <span className="bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">
                Start predicting them.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-balance">
              InvoiceIQ ka AI bata deta hai 30-60 din pehle — kaun sa buyer late karega, kab cash khatam hoga, aur kaisi defence chahiye. No more emergency loans at 36%.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
              <Button size="lg" asChild className="bg-gradient-primary text-primary-foreground hover:opacity-90 text-base h-12 px-6 glow-primary animate-glow-pulse">
                <Link to="/dashboard">Secure your cash flow — Free forever <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button size="lg" variant="outline" className="text-base h-12 px-6 border-border bg-card/30 backdrop-blur">
                <Play className="mr-2 h-4 w-4" /> Watch 2-min demo
              </Button>
            </div>

            {/* Trust bar */}
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-widest text-muted-foreground">
              <div className="flex items-center gap-2"><Lock className="h-3.5 w-3.5" /> ISO 27001</div>
              <div className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5" /> DPDP Act ready</div>
              <div>RBI Account Aggregator</div>
              <div>MSME Ministry partner</div>
              <div>TReDS integrated</div>
            </div>
          </div>

          {/* Hero stat cards floating */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mt-20 animate-fade-in-up" style={{ animationDelay: '200ms', animationFillMode: 'backwards' }}>
            {[
              { label: 'Protected so far', value: formatINR(aggregateMetrics.totalProtectedAmount), icon: ShieldCheck, color: 'text-primary' },
              { label: 'MSMEs onboard', value: aggregateMetrics.msmeCount.toLocaleString('en-IN') + '+', icon: TrendingUp, color: 'text-accent' },
              { label: 'Avg delay reduction', value: '47%', icon: Zap, color: 'text-warning' },
            ].map(s => (
              <div key={s.label} className="glass-card p-5 flex items-center gap-4">
                <div className={`h-10 w-10 rounded-xl bg-elevated flex items-center justify-center ${s.color}`}>
                  <s.icon className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <div className="font-mono text-2xl font-bold">{s.value}</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem section */}
      <section id="problem" className="py-24 border-t border-border/40">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-danger/10 text-danger text-xs font-semibold uppercase tracking-wider mb-4">
              <AlertTriangle className="h-3 w-3" /> The Late Payment Death Spiral
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Why 67% of MSMEs shut down<br />within 5 years.</h2>
            <p className="text-muted-foreground text-lg">It's not bad products. It's broken cash flow. Here's the death spiral:</p>
          </div>

          <div className="grid md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { step: 1, title: 'Buyer delays payment', desc: 'Large corporate stretches your invoice from 30 to 75+ days.', color: 'text-warning', border: 'border-warning/30' },
              { step: 2, title: 'You miss rent / salary', desc: 'Fixed costs don\'t wait. Pressure mounts.', color: 'text-warning', border: 'border-warning/30' },
              { step: 3, title: 'Take 36% emergency loan', desc: 'Predatory NBFC lends in 24 hours. Interest crushes margins.', color: 'text-danger', border: 'border-danger/30' },
              { step: 4, title: 'Margin collapse → shutdown', desc: 'Cycle repeats until business cannot survive.', color: 'text-danger', border: 'border-danger/30' },
            ].map((s) => (
              <div key={s.step} className={`glass-card glass-card-hover p-6 border-l-4 ${s.border}`}>
                <div className={`font-mono text-3xl font-bold ${s.color} mb-3`}>0{s.step}</div>
                <div className="font-semibold mb-2">{s.title}</div>
                <div className="text-sm text-muted-foreground">{s.desc}</div>
              </div>
            ))}
          </div>

          {/* Live ticker */}
          <div className="glass-card mt-12 max-w-4xl mx-auto p-6 flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Live: Total delayed payments to Indian MSMEs</div>
              <div className="font-mono text-3xl md:text-4xl font-bold text-danger flex items-center gap-1">
                <IndianRupee className="h-7 w-7" />
                <AnimatedNumber value={734250000000} format={n => formatINR(n)} duration={2000} />
              </div>
            </div>
            <div className="text-xs text-muted-foreground max-w-xs">Source: MSME Ministry parliamentary report. Updated in real-time from Samadhaan portal.</div>
          </div>
        </div>
      </section>

      {/* Layers / Features */}
      <section id="layers" className="py-24 bg-card/30 border-y border-border/40">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Four layers of defense.<br />Working 24/7.</h2>
            <p className="text-muted-foreground text-lg">Not a dashboard. A defense system that acts before you ask.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {layers.map((l, i) => (
              <div key={l.num} className="glass-card glass-card-hover p-8 group animate-fade-in-up" style={{ animationDelay: `${i * 80}ms`, animationFillMode: 'backwards' }}>
                <div className="flex items-start gap-5">
                  <div className={`h-14 w-14 rounded-2xl ${l.bg} ${l.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                    <l.icon className="h-7 w-7" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`font-mono text-xs px-2 py-0.5 rounded ${l.bg} ${l.color}`}>LAYER {l.num}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{l.title}</h3>
                    <p className="text-muted-foreground">{l.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="py-24">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
              <span className="font-mono text-primary">{formatINR(aggregateMetrics.totalProtectedAmount)}</span> protected.
            </h2>
            <p className="text-muted-foreground text-lg">Across {aggregateMetrics.msmeCount.toLocaleString('en-IN')}+ MSMEs and counting.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((t, i) => (
              <div key={t.name} className="glass-card p-6 animate-fade-in-up" style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'backwards' }}>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-warning text-warning" />)}
                </div>
                <p className="text-sm mb-5 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-border/40">
                  <div className="h-10 w-10 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                      <FileCheck className="h-3 w-3 text-primary" /> {t.biz}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-card/30 border-y border-border/40">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Honest pricing.<br />Free where it matters.</h2>
            <p className="text-muted-foreground text-lg">Start free. Pay only when automation saves you real money.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { name: 'Free', price: '₹0', sub: 'forever', features: ['Up to 5 buyers tracked', 'Basic AI predictions', 'Manual legal letter generation', 'Email + WhatsApp alerts', 'GSTIN verification'], cta: 'Start free', highlight: false },
              { name: 'Pro', price: '₹999', sub: '/month', features: ['Unlimited buyers', 'Auto-defense triggers', 'TReDS + NBFC integration', 'Retaliation tracking', 'Priority WhatsApp support', 'Custom auto-rules'], cta: 'Start 14-day trial', highlight: true },
              { name: 'Enterprise', price: 'Custom', sub: 'CA firms & multi-user', features: ['White-label for CA firms', 'Multi-user, role-based access', 'API access', 'Dedicated success manager', 'On-prem deployment available'], cta: 'Contact sales', highlight: false },
            ].map((p) => (
              <div key={p.name} className={`glass-card p-8 relative ${p.highlight ? 'border-primary/60 glow-primary' : ''}`}>
                {p.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-primary text-primary-foreground text-xs font-bold uppercase tracking-wider">
                    Most popular
                  </div>
                )}
                <div className="mb-6">
                  <div className="text-sm text-muted-foreground uppercase tracking-widest mb-2">{p.name}</div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold font-mono">{p.price}</span>
                    <span className="text-muted-foreground text-sm">{p.sub}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {p.features.map(f => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className={p.highlight ? 'w-full bg-gradient-primary text-primary-foreground hover:opacity-90' : 'w-full'} variant={p.highlight ? 'default' : 'outline'}>
                  <Link to="/dashboard">{p.cta}</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Honest answers.</h2>
            <p className="text-muted-foreground text-lg">The questions every MSME owner asks first.</p>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`q-${i}`} className="glass-card border px-5">
                <AccordionTrigger className="text-left font-semibold hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-card/30 border-y border-border/40">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">Stop praying. Start predicting.</h2>
          <p className="text-muted-foreground text-lg mb-8">Sign up with GSTIN. First insights in 10 minutes. Free forever.</p>
          <Button size="lg" asChild className="bg-gradient-primary text-primary-foreground hover:opacity-90 text-base h-12 px-8 glow-primary">
            <Link to="/dashboard">Secure my cash flow now <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border/40">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <Logo />
              <p className="text-sm text-muted-foreground mt-3">AI-powered cash flow defense for Indian MSMEs.</p>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Product</div>
              <ul className="space-y-2 text-sm">
                <li><a href="#layers" className="hover:text-primary">How it works</a></li>
                <li><a href="#pricing" className="hover:text-primary">Pricing</a></li>
                <li><Link to="/dashboard" className="hover:text-primary">Dashboard demo</Link></li>
              </ul>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Resources</div>
              <ul className="space-y-2 text-sm">
                <li><a className="hover:text-primary" href="#">MSME Samadhaan portal</a></li>
                <li><a className="hover:text-primary" href="#">TReDS guidelines</a></li>
                <li><a className="hover:text-primary" href="#">Section 43B(h) explained</a></li>
              </ul>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Contact</div>
              <ul className="space-y-2 text-sm">
                <li>WhatsApp: +91 98765 43210</li>
                <li>hello@invoiceiq.in</li>
                <li>Mumbai · Delhi · Bengaluru</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-border/40 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
            <div>© 2026 InvoiceIQ Technologies Pvt Ltd. CIN: U72900MH2024PTC123456</div>
            <div className="flex items-center gap-4">
              <span>ISO 27001</span><span>DPDP Act ready</span><span>GST integrated</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
