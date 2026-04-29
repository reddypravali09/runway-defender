import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Bell, Search, ChevronDown, LayoutDashboard, Users, FileText, ShieldAlert, Banknote, Scale, BarChart3, Settings, Globe } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { aggregateMetrics } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarProvider, SidebarTrigger, useSidebar,
} from '@/components/ui/sidebar';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/dashboard/buyers', label: 'My Buyers', icon: Users },
  { to: '/dashboard/invoices', label: 'Invoices', icon: FileText },
  { to: '/dashboard/defense', label: 'Defense Center', icon: ShieldAlert },
  { to: '/dashboard/finance', label: 'Financing', icon: Banknote },
  { to: '/dashboard/legal', label: 'Legal Docs', icon: Scale },
  { to: '/dashboard/reports', label: 'Reports', icon: BarChart3 },
  { to: '/dashboard/settings', label: 'Settings', icon: Settings },
];

function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';
  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarContent>
        <div className={cn('h-16 flex items-center border-b border-sidebar-border', collapsed ? 'justify-center' : 'px-5')}>
          <Logo withText={!collapsed} />
        </div>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="px-2 py-3 gap-0.5">
              {navItems.map(item => (
                <SidebarMenuItem key={item.to}>
                  <SidebarMenuButton asChild className="h-10">
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) => cn(
                        'flex items-center gap-3 px-3 rounded-lg text-sm transition-colors',
                        isActive
                          ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
                          : 'text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground',
                      )}
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                      {!collapsed && <span>{item.label}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

function RunwayPill() {
  const days = aggregateMetrics.survivalRunwayDays;
  const tone = days < 15 ? 'danger' : days < 30 ? 'warning' : 'primary';
  const colorMap: Record<string, string> = {
    danger: 'bg-danger/10 text-danger border-danger/30',
    warning: 'bg-warning/10 text-warning border-warning/30',
    primary: 'bg-primary/10 text-primary border-primary/30',
  };
  return (
    <div className={cn('hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full border font-mono text-sm', colorMap[tone])}>
      <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
      <span className="text-xs uppercase tracking-widest opacity-80">Runway</span>
      <span className="font-bold tabular-nums">{days}d</span>
    </div>
  );
}

export default function DashboardLayout() {
  const loc = useLocation();
  const titles: Record<string, string> = {
    '/dashboard': 'Cash Flow Command Center',
    '/dashboard/buyers': 'Buyer Reliability',
    '/dashboard/invoices': 'Invoices',
    '/dashboard/defense': 'Defense Center',
    '/dashboard/finance': 'Financing Marketplace',
    '/dashboard/legal': 'Legal Documents',
    '/dashboard/reports': 'Reports & Analytics',
    '/dashboard/settings': 'Settings',
  };
  const title = titles[loc.pathname] ?? (loc.pathname.startsWith('/dashboard/buyers/') ? 'Buyer Detail' : 'Dashboard');

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 border-b border-border/60 flex items-center justify-between px-4 md:px-6 bg-background/80 backdrop-blur sticky top-0 z-30">
            <div className="flex items-center gap-3 min-w-0">
              <SidebarTrigger />
              <div className="hidden sm:block min-w-0">
                <h1 className="text-lg font-semibold tracking-tight truncate">{title}</h1>
              </div>
            </div>
            <div className="flex items-center gap-2 md:gap-3">
              <div className="hidden lg:flex items-center gap-2 h-9 px-3 rounded-lg border border-border bg-card/50 text-sm text-muted-foreground w-72">
                <Search className="h-4 w-4" />
                <span>Search buyers, invoices…</span>
                <kbd className="ml-auto font-mono text-xs px-1.5 py-0.5 rounded border border-border bg-elevated">⌘K</kbd>
              </div>
              <RunwayPill />
              <Button variant="ghost" size="icon" className="hidden sm:inline-flex">
                <Globe className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-4 w-4" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-danger" />
              </Button>
              <button className="flex items-center gap-2 h-9 px-2 rounded-lg hover:bg-elevated transition-colors">
                <div className="h-7 w-7 rounded-full bg-gradient-primary flex items-center justify-center text-xs font-bold text-primary-foreground">RM</div>
                <ChevronDown className="h-3 w-3 text-muted-foreground hidden sm:block" />
              </button>
            </div>
          </header>
          <main className="flex-1 overflow-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
