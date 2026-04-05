import { Wallet2, TrendingUp, ArrowDownCircle } from 'lucide-react';
import { formatCurrency } from '../utils/financeHelpers';

const variants = {
  balance: {
    title: 'Total Balance',
    icon: Wallet2,
    accent: 'bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-100',
  },
  income: {
    title: 'Total Income',
    icon: TrendingUp,
    accent: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-100',
  },
  expense: {
    title: 'Total Expenses',
    icon: ArrowDownCircle,
    accent: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-100',
  },
};

export function SummaryCards({ totals }) {
  const items = [
    { key: 'balance', value: totals.balance },
    { key: 'income', value: totals.income },
    { key: 'expense', value: totals.expenses },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {items.map(({ key, value }) => {
        const Icon = variants[key].icon;
        return (
          <div
            key={key}
            className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-soft transition hover:-translate-y-0.5 hover:shadow-card dark:border-slate-800/70 dark:bg-slate-900/60"
          >
            <div className="flex items-center justify-between">
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl text-lg ${variants[key].accent}`}>
                <Icon size={22} />
              </div>
              <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">
                {variants[key].title}
              </span>
            </div>
            <p className="mt-4 text-2xl font-semibold text-slate-900 dark:text-slate-100">{formatCurrency(value)}</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {key === 'balance'
                ? 'Available after expenses'
                : key === 'income'
                  ? 'Cash inflow this period'
                  : 'Tracked spending'}
            </p>
          </div>
        );
      })}
    </div>
  );
}
