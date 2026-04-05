import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

export function FilterBar() {
  const { filters, setFilter, resetFilters, categories } = useFinance();

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-soft dark:border-slate-800/70 dark:bg-slate-900/60 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm transition focus-within:border-primary-300 focus-within:ring-2 focus-within:ring-primary-100 dark:border-slate-700 dark:bg-slate-900/80 dark:focus-within:border-primary-500 dark:focus-within:ring-primary-900/50">
        <Search size={18} className="text-slate-400" />
        <input
          className="h-9 w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100"
          placeholder="Search description, category, type"
          value={filters.search}
          onChange={(e) => setFilter('search', e.target.value)}
        />
      </div>
      <div className="flex flex-wrap items-center gap-2 md:justify-end">
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
          <SlidersHorizontal size={16} className="text-slate-400" />
          <select
            className="bg-transparent text-sm text-slate-700 outline-none dark:text-slate-200"
            value={filters.category}
            onChange={(e) => setFilter('category', e.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <div className="h-4 w-px bg-slate-200 dark:bg-slate-700" />
          <select
            className="bg-transparent text-sm text-slate-700 outline-none dark:text-slate-200"
            value={filters.type}
            onChange={(e) => setFilter('type', e.target.value)}
          >
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <div className="h-4 w-px bg-slate-200 dark:bg-slate-700" />
          <select
            className="bg-transparent text-sm text-slate-700 outline-none dark:text-slate-200"
            value={filters.sort}
            onChange={(e) => setFilter('sort', e.target.value)}
          >
            <option value="date-desc">Newest</option>
            <option value="date-asc">Oldest</option>
            <option value="amount-desc">Amount ?</option>
            <option value="amount-asc">Amount ?</option>
          </select>
        </div>
        <button
          onClick={resetFilters}
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:-translate-y-0.5 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <RotateCcw size={16} /> Reset
        </button>
      </div>
    </div>
  );
}
