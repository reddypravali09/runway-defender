// Realistic mock data for Indian MSME scenario

export type Buyer = {
  id: string;
  name: string;
  industry: string;
  gstin: string;
  reliability: number; // 0-100
  avgDelayDays: number;
  trend: number[]; // last 6 months delay days
  openInvoicesCount: number;
  predictedLateAmount: number;
  monthlyOrderVolume: number[]; // last 6 months
  retaliationRisk: number; // 0-100
  logo?: string;
};

export type Invoice = {
  id: string;
  invoiceNumber: string;
  buyerId: string;
  buyerName: string;
  amount: number;
  issueDate: string;
  dueDate: string;
  daysUntilDue: number;
  predictedDelay: number; // days
  onTimeProbability: number; // 0-100
  risk: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'paid' | 'overdue';
};

export type CashFlowPoint = {
  day: number;
  date: string;
  expected: number;
  predicted: number;
  fixedCosts: number;
};

export type AIInsight = {
  id: string;
  type: 'warning' | 'info' | 'action' | 'opportunity';
  title: string;
  description: string;
  cta?: string;
  timestamp: string;
};

export type FinancingOffer = {
  id: string;
  provider: string;
  type: 'TReDS' | 'NBFC Loan' | 'Insurance' | 'Escrow';
  amount: number;
  cost: string;
  speed: string;
  description: string;
  brandColor: string;
};

export type DefenseAction = {
  id: string;
  type: 'Legal' | 'Financial' | 'Escalation';
  title: string;
  buyer: string;
  trigger: 'Auto' | 'Manual';
  status: 'Scheduled' | 'In Progress' | 'Completed';
  date: string;
  outcome?: string;
  cost?: number;
};

export const buyers: Buyer[] = [
  {
    id: 'b1', name: 'Reliance Retail', industry: 'Retail', gstin: '27AAACR5055K1Z5',
    reliability: 42, avgDelayDays: 38,
    trend: [22, 28, 31, 35, 36, 38],
    openInvoicesCount: 8, predictedLateAmount: 845000,
    monthlyOrderVolume: [12, 14, 13, 15, 11, 10], retaliationRisk: 18,
  },
  {
    id: 'b2', name: 'Tata Motors', industry: 'Automotive', gstin: '27AAACT2727Q1ZW',
    reliability: 78, avgDelayDays: 12,
    trend: [10, 11, 9, 13, 12, 12],
    openInvoicesCount: 5, predictedLateAmount: 215000,
    monthlyOrderVolume: [8, 9, 10, 11, 12, 12], retaliationRisk: 8,
  },
  {
    id: 'b3', name: 'Aditya Birla Fashion', industry: 'Apparel', gstin: '27AAACA8907L1ZS',
    reliability: 31, avgDelayDays: 52,
    trend: [35, 41, 47, 49, 51, 52],
    openInvoicesCount: 6, predictedLateAmount: 685000,
    monthlyOrderVolume: [9, 8, 7, 5, 4, 3], retaliationRisk: 89,
  },
  {
    id: 'b4', name: 'D-Mart', industry: 'Retail', gstin: '27AAACA8186L1ZJ',
    reliability: 84, avgDelayDays: 8,
    trend: [9, 8, 7, 8, 9, 8],
    openInvoicesCount: 4, predictedLateAmount: 95000,
    monthlyOrderVolume: [15, 16, 16, 17, 18, 18], retaliationRisk: 5,
  },
  {
    id: 'b5', name: 'ITC Limited', industry: 'FMCG', gstin: '19AAACI5950L1ZW',
    reliability: 71, avgDelayDays: 18,
    trend: [15, 16, 18, 20, 19, 18],
    openInvoicesCount: 3, predictedLateAmount: 125000,
    monthlyOrderVolume: [7, 8, 8, 9, 9, 10], retaliationRisk: 11,
  },
  {
    id: 'b6', name: 'Asian Paints', industry: 'Manufacturing', gstin: '27AAACA6666P1ZF',
    reliability: 65, avgDelayDays: 22,
    trend: [18, 20, 21, 23, 22, 22],
    openInvoicesCount: 2, predictedLateAmount: 78000,
    monthlyOrderVolume: [5, 6, 6, 7, 7, 6], retaliationRisk: 14,
  },
  {
    id: 'b7', name: 'Hindustan Unilever', industry: 'FMCG', gstin: '27AAACH1657N1ZX',
    reliability: 88, avgDelayDays: 6,
    trend: [7, 6, 5, 7, 6, 6],
    openInvoicesCount: 2, predictedLateAmount: 28000,
    monthlyOrderVolume: [10, 11, 11, 12, 12, 13], retaliationRisk: 4,
  },
];

const today = new Date();
const fmtDate = (d: Date) => d.toISOString().slice(0, 10);

export const invoices: Invoice[] = Array.from({ length: 24 }, (_, i) => {
  const buyer = buyers[i % buyers.length];
  const amount = Math.round((50000 + Math.random() * 1450000) / 1000) * 1000;
  const dueOffset = Math.floor(Math.random() * 80) - 10;
  const due = new Date(today); due.setDate(today.getDate() + dueOffset);
  const issue = new Date(due); issue.setDate(due.getDate() - 30);
  const onTime = Math.max(5, Math.min(95, buyer.reliability - 5 + Math.random() * 10));
  const predictedDelay = Math.round(buyer.avgDelayDays * (0.7 + Math.random() * 0.6));
  const risk: Invoice['risk'] =
    onTime > 75 ? 'low' : onTime > 50 ? 'medium' : onTime > 30 ? 'high' : 'critical';
  return {
    id: `inv-${i+1}`,
    invoiceNumber: `INV-${2800 + i}`,
    buyerId: buyer.id,
    buyerName: buyer.name,
    amount,
    issueDate: fmtDate(issue),
    dueDate: fmtDate(due),
    daysUntilDue: dueOffset,
    predictedDelay,
    onTimeProbability: Math.round(onTime),
    risk,
    status: dueOffset < -5 ? 'overdue' : 'open',
  };
});

export const cashFlowProjection: CashFlowPoint[] = Array.from({ length: 90 }, (_, i) => {
  const date = new Date(today); date.setDate(today.getDate() + i);
  const baseInflow = 180000 + Math.sin(i / 8) * 60000 + Math.random() * 40000;
  const expected = baseInflow + (i > 5 && i < 25 ? 250000 : 0) + (i > 40 && i < 55 ? 320000 : 0);
  // predicted is 15-35% lower due to delays, with sharper dips
  const delayFactor = 0.65 + Math.sin(i / 12) * 0.1;
  const predicted = expected * delayFactor;
  const fixedCosts = 145000;
  return {
    day: i,
    date: fmtDate(date),
    expected: Math.round(expected),
    predicted: Math.round(predicted),
    fixedCosts,
  };
});

export const aiInsights: AIInsight[] = [
  {
    id: 'ai1', type: 'warning',
    title: 'Reliance Retail payment cycle slowed 23% in Q2',
    description: 'Consider requesting advance payment on new POs. Their reliability dropped from 65 to 42 over 6 months.',
    cta: 'Draft advance payment request',
    timestamp: '2 hours ago',
  },
  {
    id: 'ai2', type: 'action',
    title: 'Runway drops to 12 days if Tata Motors delays >15 days',
    description: 'Activate invoice insurance now to lock in coverage at ₹2,400/month before risk reprices.',
    cta: 'Activate insurance',
    timestamp: '5 hours ago',
  },
  {
    id: 'ai3', type: 'opportunity',
    title: 'TReDS discount rates favourable this week',
    description: '3 similar MSMEs in textiles discounted at 2.1% — market rate is 0.4% below your last transaction.',
    cta: 'Review eligible invoices',
    timestamp: '1 day ago',
  },
  {
    id: 'ai4', type: 'warning',
    title: 'Aditya Birla Fashion: 89% retaliation risk detected',
    description: 'Order volume dropped 67% after legal warning sent on 15-Mar. Consider Samadhaan complaint.',
    cta: 'File MSME complaint',
    timestamp: '1 day ago',
  },
  {
    id: 'ai5', type: 'info',
    title: 'D-Mart consistently pays 5 days early',
    description: 'Strong relationship — consider increasing credit terms or proposing volume discount for guaranteed orders.',
    cta: 'Draft proposal',
    timestamp: '2 days ago',
  },
];

export const financingOffers: FinancingOffer[] = [
  {
    id: 'f1', provider: 'RXIL TReDS', type: 'TReDS',
    amount: 850000, cost: '1.8% discount', speed: '48 hours',
    description: 'Discount eligible Reliance Retail invoices on TReDS exchange.',
    brandColor: 'hsl(217 91% 60%)',
  },
  {
    id: 'f2', provider: 'Lendingkart', type: 'NBFC Loan',
    amount: 500000, cost: '14% p.a.', speed: '24 hours',
    description: 'Pre-approved working capital loan based on invoice portfolio.',
    brandColor: 'hsl(38 92% 50%)',
  },
  {
    id: 'f3', provider: 'ECGC Insurance', type: 'Insurance',
    amount: 2400, cost: '₹2,400 premium', speed: 'Instant',
    description: 'Cover 3 open invoices against payment default for 90 days.',
    brandColor: 'hsl(258 90% 66%)',
  },
  {
    id: 'f4', provider: 'EscrowPay', type: 'Escrow',
    amount: 0, cost: 'Free', speed: 'Same day',
    description: 'Generate escrow request for 30% advance on next Tata Motors PO.',
    brandColor: 'hsl(158 64% 40%)',
  },
];

export const defenseActions: DefenseAction[] = [
  { id: 'd1', type: 'Legal', title: 'Auto-sent Section 43B(h) reminder', buyer: 'Aditya Birla Fashion', trigger: 'Auto', status: 'Completed', date: '2 days ago', outcome: 'Acknowledged, payment promised by 30-Apr' },
  { id: 'd2', type: 'Financial', title: 'TReDS discounting executed', buyer: 'Reliance Retail', trigger: 'Manual', status: 'Completed', date: '5 days ago', outcome: '₹4,20,000 received in 36 hours', cost: 7560 },
  { id: 'd3', type: 'Legal', title: 'Scheduled: Legal warning email', buyer: 'Reliance Retail', trigger: 'Auto', status: 'Scheduled', date: 'In 4 days' },
  { id: 'd4', type: 'Escalation', title: 'MSME Samadhaan complaint draft', buyer: 'Aditya Birla Fashion', trigger: 'Manual', status: 'In Progress', date: 'Yesterday' },
  { id: 'd5', type: 'Financial', title: 'Invoice insurance activated', buyer: 'ITC Limited', trigger: 'Manual', status: 'Completed', date: '1 week ago', outcome: '3 invoices covered, ₹2,400 premium', cost: 2400 },
];

export const upcomingTimeline = [
  { day: 4, title: 'Auto-send legal reminder to Aditya Birla Fashion', status: 'Scheduled' as const, type: 'Legal' as const },
  { day: 8, title: 'Survival runway hits 15 days → Trigger TReDS check', status: 'Scheduled' as const, type: 'Financial' as const },
  { day: 12, title: 'Invoice INV-2847 due (78% chance of delay)', status: 'Scheduled' as const, type: 'Escalation' as const },
  { day: 18, title: 'Auto-discount eligible invoices on TReDS', status: 'Scheduled' as const, type: 'Financial' as const },
  { day: 24, title: 'Buyer health re-evaluation for Reliance Retail', status: 'Scheduled' as const, type: 'Legal' as const },
];

export const aggregateMetrics = {
  survivalRunwayDays: 34,
  atRiskRevenue: 1245000,
  monthlyRevenue: 3800000,
  buyerHealthScore: 68,
  buyerHealthTrend: -12,
  activeDefensesCount: 4,
  legalWarningsSent: 3,
  invoicesDiscounted: 1,
  retaliationFlags: 1,
  totalProtectedAmount: 4700000000, // ₹47Cr
  msmeCount: 1247,
};

export const formatINR = (n: number) => {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)} L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(1)}K`;
  return `₹${n}`;
};

export const formatINRFull = (n: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
