import { ArrowUpRight, ArrowDownRight, PiggyBank, PieChart as PieIcon } from 'lucide-react';
import { formatCurrency } from '../utils/financeHelpers';

export function Insights({ highestCategoryEntry, comparison, totals }) {
  const [categoryName, categoryValue] = highestCategoryEntry || ['N/A', 0];
  const delta = comparison.delta;
  const isUp = delta <= 0; // spending down is good

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-soft dark:border-slate-800/70 dark:bg-slate-900/60">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">Highest spending</p>
            <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">{categoryName}</p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-100">
            <PieIcon size={18} />
          </span>
        </div>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{formatCurrency(categoryValue)} this period</p>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-soft dark:border-slate-800/70 dark:bg-slate-900/60">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">Monthly spending</p>
            <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
              {comparison.currentMonth || 'N/A'}
            </p>
          </div>
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-xl ${
              isUp
                ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-100'
                : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-100'
            }`}
          >
            {isUp ? <ArrowDownRight size={18} /> : <ArrowUpRight size={18} />}
          </span>
        </div>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          {formatCurrency(comparison.currentValue)} vs {formatCurrency(comparison.previousValue)} last month
        </p>
        <p
          className={`mt-1 text-xs font-medium ${
            isUp ? 'text-emerald-600 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-200'
          }`}
        >
          {isUp ? 'Down' : 'Up'} {formatCurrency(Math.abs(delta))}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-soft dark:border-slate-800/70 dark:bg-slate-900/60">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">Total savings</p>
            <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">{formatCurrency(totals.savings)}</p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-100">
            <PiggyBank size={18} />
          </span>
        </div>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Income minus expenses</p>
      </div>
    </div>
  );
}
