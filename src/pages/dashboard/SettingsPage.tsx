import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { CheckCircle2, Building2, Wallet, Bell, Users } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Profile, integrations, defense rules, and team.</p>
      </div>

      <section className="glass-card p-6 space-y-4">
        <div className="flex items-center gap-2 mb-2"><Building2 className="h-4 w-4 text-primary" /><h2 className="font-semibold">Business profile</h2></div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Business name</Label>
            <Input defaultValue="Mehta Textiles Pvt Ltd" />
          </div>
          <div className="space-y-2">
            <Label>GSTIN <span className="text-primary text-xs ml-1"><CheckCircle2 className="h-3 w-3 inline" /> verified</span></Label>
            <Input defaultValue="27AAAAA0000A1Z5" disabled className="font-mono" />
          </div>
        </div>
      </section>

      <section className="glass-card p-6 space-y-4">
        <div className="flex items-center gap-2 mb-2"><Wallet className="h-4 w-4 text-primary" /><h2 className="font-semibold">Fixed monthly costs</h2></div>
        <p className="text-xs text-muted-foreground -mt-2">Used to compute survival runway.</p>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="space-y-2"><Label>Rent</Label><Input defaultValue="45000" className="font-mono" /></div>
          <div className="space-y-2"><Label>Salaries</Label><Input defaultValue="85000" className="font-mono" /></div>
          <div className="space-y-2"><Label>EMIs</Label><Input defaultValue="15000" className="font-mono" /></div>
        </div>
      </section>

      <section className="glass-card p-6 space-y-4">
        <div className="flex items-center gap-2 mb-2"><Bell className="h-4 w-4 text-primary" /><h2 className="font-semibold">Alerts</h2></div>
        {[
          ['WhatsApp alerts', true],
          ['SMS alerts', true],
          ['Email alerts', true],
          ['Push notifications (mobile app)', false],
          ['Auto-trigger defense when runway < 15 days', true],
          ['Auto-send legal notice after 60 days delay', true],
        ].map(([label, on]) => (
          <div key={label as string} className="flex items-center justify-between py-2">
            <span className="text-sm">{label}</span>
            <Switch defaultChecked={on as boolean} />
          </div>
        ))}
      </section>

      <section className="glass-card p-6 space-y-4">
        <div className="flex items-center gap-2 mb-2"><Users className="h-4 w-4 text-primary" /><h2 className="font-semibold">Team</h2></div>
        {[{ name: 'Rajesh Mehta', role: 'Owner' }, { name: 'CA Suresh Patel', role: 'Chartered Accountant' }].map(m => (
          <div key={m.name} className="flex items-center justify-between py-2 border-b border-border/30 last:border-0">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-gradient-primary flex items-center justify-center text-xs font-bold text-primary-foreground">{m.name[0]}</div>
              <div>
                <div className="text-sm font-medium">{m.name}</div>
                <div className="text-xs text-muted-foreground">{m.role}</div>
              </div>
            </div>
            <Button variant="ghost" size="sm">Manage</Button>
          </div>
        ))}
        <Button variant="outline" className="w-full">+ Invite team member</Button>
      </section>

      <div className="flex justify-end">
        <Button className="bg-gradient-primary text-primary-foreground hover:opacity-90">Save changes</Button>
      </div>
    </div>
  );
}
