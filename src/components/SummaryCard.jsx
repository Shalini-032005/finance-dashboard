import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { formatCurrency } from '../utils';

const configs = {
  balance: {
    icon: Wallet,
    label: 'Total Balance',
    color: 'from-brand-500 to-brand-600',
    iconBg: 'bg-brand-600',
    textColor: 'text-white',
  },
  income: {
    icon: TrendingUp,
    label: 'Total Income',
    color: 'from-sky-500 to-sky-600',
    iconBg: 'bg-sky-600',
    textColor: 'text-white',
  },
  expense: {
    icon: TrendingDown,
    label: 'Total Expenses',
    color: 'from-rose-500 to-rose-600',
    iconBg: 'bg-rose-600',
    textColor: 'text-white',
  },
};

export default function SummaryCard({ type, value }) {
  const cfg = configs[type];
  const Icon = cfg.icon;

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${cfg.color} p-6 shadow-lg animate-slide-up hover:scale-[1.02] transition-transform duration-200`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-white/70 uppercase tracking-widest mb-1">{cfg.label}</p>
          <p className="text-3xl font-bold text-white font-mono">{formatCurrency(value)}</p>
        </div>
        <div className={`${cfg.iconBg} bg-opacity-40 rounded-xl p-3`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
      {/* Decorative blob */}
      <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/10 rounded-full" />
      <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-white/10 rounded-full" />
    </div>
  );
}
