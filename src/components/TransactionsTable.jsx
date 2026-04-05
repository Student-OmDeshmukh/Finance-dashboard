import { Trash2, Plus, Lock } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/financeHelpers';

const badgeByType = {
  income: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-100',
  expense: 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-100',
};

export function TransactionsTable({ onAdd }) {
  const { filteredTransactions, deleteTransaction, role, loading } = useFinance();

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-soft dark:border-slate-800/70 dark:bg-slate-900/60">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Transactions</p>
          <p className="text-xs text-slate-500">Sorted & filtered in real time</p>
        </div>
        <button
          onClick={onAdd}
          disabled={role !== 'Admin'}
          className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition ${
            role === 'Admin'
              ? 'bg-primary-600 text-white shadow-sm hover:-translate-y-0.5 hover:bg-primary-700'
              : 'cursor-not-allowed border border-dashed border-slate-200 text-slate-400 dark:border-slate-700'
          }`}
        >
          {role === 'Admin' ? <Plus size={16} /> : <Lock size={16} />}
          {role === 'Admin' ? 'Add transaction' : 'Read only'}
        </button>
      </div>

      <div className="overflow-auto rounded-xl border border-slate-100 dark:border-slate-800">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Description</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3 text-right">Amount</th>
              <th className="px-4 py-3 text-center">Type</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <LoadingRows />
            ) : filteredTransactions.length === 0 ? (
              <EmptyState />
            ) : (
              filteredTransactions.map((t) => (
                <tr key={t.id} className="border-b border-slate-50 last:border-none dark:border-slate-800">
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-200">
                    {new Date(t.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">{t.description}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{t.category}</td>
                  <td className={`px-4 py-3 text-right font-semibold ${
                    t.type === 'income' ? 'text-emerald-600 dark:text-emerald-200' : 'text-rose-600 dark:text-rose-200'
                  }`}>
                    {t.type === 'income' ? '+' : '-'}
                    {formatCurrency(t.amount)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeByType[t.type]}`}>
                      {t.type}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      disabled={role !== 'Admin'}
                      onClick={() => deleteTransaction(t.id)}
                      className={`inline-flex items-center justify-center rounded-lg px-2 py-1 text-slate-500 transition hover:-translate-y-0.5 hover:text-rose-600 ${
                        role !== 'Admin' ? 'cursor-not-allowed opacity-50' : ''
                      }`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const EmptyState = () => (
  <tr>
    <td colSpan={6} className="px-4 py-12 text-center text-slate-500 dark:text-slate-400">
      No transactions match your filters. Try adjusting the search or add a new record.
    </td>
  </tr>
);

const LoadingRows = () => (
  <>
    {Array.from({ length: 5 }).map((_, idx) => (
      <tr key={idx} className="border-b border-slate-50 last:border-none dark:border-slate-800">
        {Array.from({ length: 6 }).map((__, cellIdx) => (
          <td key={cellIdx} className="px-4 py-3">
            <div className="h-4 w-full animate-pulse rounded bg-slate-200/70 dark:bg-slate-700/70" />
          </td>
        ))}
      </tr>
    ))}
  </>
);
