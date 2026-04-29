import { Sparkles, Download, Send, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const templates = [
  { id: 't1', name: 'Payment Reminder (Gentle)', desc: 'First friendly nudge.', tone: 'soft' },
  { id: 't2', name: 'Payment Reminder (Firm)', desc: 'Clear consequences mentioned.', tone: 'medium' },
  { id: 't3', name: 'Section 43B(h) Legal Notice', desc: 'Statutory notice under MSME Act.', tone: 'strong' },
  { id: 't4', name: 'Demand Letter', desc: 'Formal demand prior to litigation.', tone: 'strong' },
  { id: 't5', name: 'MSME Samadhaan Complaint', desc: 'Auto-fill government portal complaint.', tone: 'strong' },
  { id: 't6', name: 'Retaliation Evidence Dossier', desc: 'Compiled evidence of order drops post-action.', tone: 'medium' },
];

const sample = `Dear [Buyer Name],

This is a reminder regarding outstanding invoice [INV-2847] dated [03-Mar-2026] for ₹[8,45,000] which became due on [02-Apr-2026].

As per Section 43B(h) of the Income Tax Act, 1961 read with Section 15 of the MSMED Act, 2006, payments to micro and small enterprises must be made within 45 days from the date of acceptance.

We request you to settle this invoice within 7 days to avoid statutory implications.

Yours sincerely,
[Your Business Name]`;

export default function LegalPage() {
  const [active, setActive] = useState(templates[2]);

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Legal Documents</h1>
        <p className="text-sm text-muted-foreground mt-1">AI-drafted, legally compliant documents in seconds. Edit before sending.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Templates */}
        <div className="space-y-2">
          <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2 px-1">Templates</div>
          {templates.map(t => (
            <button key={t.id} onClick={() => setActive(t)}
              className={cn('w-full text-left glass-card p-4 hover:border-primary/40 transition-colors',
                active.id === t.id && 'border-primary/60 bg-primary/5')}
            >
              <div className="flex items-start gap-3">
                <FileText className={cn('h-4 w-4 mt-0.5', active.id === t.id ? 'text-primary' : 'text-muted-foreground')} />
                <div>
                  <div className="font-medium text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{t.desc}</div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Editor */}
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold">{active.name}</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Variables in <span className="text-accent">[brackets]</span> are AI-filled from buyer + invoice data.</p>
            </div>
            <Button size="sm" variant="outline"><Sparkles className="h-3.5 w-3.5 mr-1.5" /> Regenerate</Button>
          </div>
          <textarea
            className="w-full h-[420px] bg-background/40 border border-border rounded-xl p-4 font-mono text-sm leading-relaxed resize-none focus:outline-none focus:border-primary/60 transition-colors"
            defaultValue={sample}
          />
          <div className="flex items-center gap-2 mt-4">
            <Button variant="outline"><Download className="h-3.5 w-3.5 mr-1.5" /> Download PDF</Button>
            <Button className="bg-gradient-primary text-primary-foreground hover:opacity-90"><Send className="h-3.5 w-3.5 mr-1.5" /> Send via registered email</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
