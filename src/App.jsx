import { useState } from 'react';
import './App.css';
import { SummaryCards } from './components/SummaryCards';
import { BalanceTrend } from './components/BalanceTrend';
import { SpendingDonut } from './components/SpendingDonut';
import { TransactionsTable } from './components/TransactionsTable';
import { FilterBar } from './components/FilterBar';
import { RoleSwitcher } from './components/RoleSwitcher';
import { ThemeToggle } from './components/ThemeToggle';
import { Insights } from './components/Insights';
import { AddTransactionModal } from './components/AddTransactionModal';
import { useFinance } from './context/FinanceContext';
import { motion as Motion } from 'framer-motion';

function App() {
  const { totals, trend, pie, highestCategoryEntry, comparison } = useFinance();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-6 sm:px-6 lg:px-8">
        <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-600">Finance</p>
            <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Control Center</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Overview of balances, transactions, and spending insights.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:justify-end">
            <RoleSwitcher />
            <ThemeToggle />
          </div>
        </header>

        <div className="space-y-5">
          <Motion.section initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
            <SummaryCards totals={totals} />
          </Motion.section>

          <Motion.section
            className="grid gap-4 lg:grid-cols-12"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.25 }}
          >
            <div className="lg:col-span-7">
              <BalanceTrend data={trend} />
            </div>
            <div className="lg:col-span-5">
              <SpendingDonut data={pie} />
            </div>
          </Motion.section>

          <Motion.section initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.25 }}>
            <Insights highestCategoryEntry={highestCategoryEntry} comparison={comparison} totals={totals} />
          </Motion.section>

          <Motion.section initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.25 }}>
            <FilterBar />
          </Motion.section>

          <Motion.section initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.25 }}>
            <TransactionsTable onAdd={() => setModalOpen(true)} />
          </Motion.section>
        </div>
      </div>

      {modalOpen && <AddTransactionModal onClose={() => setModalOpen(false)} />}
    </div>
  );
}

export default App;
