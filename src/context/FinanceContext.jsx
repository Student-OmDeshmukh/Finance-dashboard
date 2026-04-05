import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { initialTransactions, startingBalance } from '../data/mockData';
import {
  balanceTrend,
  computeTotals,
  computeCategoryTotals,
  monthlyComparison,
  spendingPieData,
} from '../utils/financeHelpers';

const FinanceContext = createContext();

const defaultFilters = {
  search: '',
  category: 'all',
  type: 'all',
  sort: 'date-desc',
};

/* eslint react-refresh/only-export-components: off */

const fromStorage = (key, fallback) => {
  if (typeof localStorage === 'undefined') return fallback;
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => fromStorage('fd-transactions', initialTransactions));
  const [filters, setFilters] = useState(defaultFilters);
  const [role, setRole] = useState(() => {
    if (typeof localStorage === 'undefined') return 'Admin';
    return localStorage.getItem('fd-role') || 'Admin';
  });
  const [theme, setTheme] = useState(() => {
    if (typeof localStorage === 'undefined') return 'light';
    return localStorage.getItem('fd-theme') || 'light';
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem('fd-transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem('fd-role', role);
  }, [role]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('fd-theme', theme);
    }
  }, [theme]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 520);
    return () => clearTimeout(timer);
  }, []);

  const setFilter = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));
  const resetFilters = () => setFilters(defaultFilters);

  const addTransaction = (payload) => {
    if (role !== 'Admin') return;
    const id = crypto.randomUUID ? crypto.randomUUID() : `id-${Date.now()}`;
    setTransactions((prev) => [{ ...payload, id }, ...prev]);
  };

  const deleteTransaction = (id) => {
    if (role !== 'Admin') return;
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const filteredTransactions = useMemo(() => {
    let data = [...transactions];
    const search = filters.search.trim().toLowerCase();

    if (search) {
      data = data.filter(
        (t) =>
          t.description.toLowerCase().includes(search) ||
          t.category.toLowerCase().includes(search) ||
          t.type.toLowerCase().includes(search),
      );
    }

    if (filters.category !== 'all') {
      data = data.filter((t) => t.category === filters.category);
    }

    if (filters.type !== 'all') {
      data = data.filter((t) => t.type === filters.type);
    }

    if (filters.sort === 'date-desc') {
      data.sort((a, b) => new Date(b.date) - new Date(a.date));
    }
    if (filters.sort === 'date-asc') {
      data.sort((a, b) => new Date(a.date) - new Date(b.date));
    }
    if (filters.sort === 'amount-desc') {
      data.sort((a, b) => b.amount - a.amount);
    }
    if (filters.sort === 'amount-asc') {
      data.sort((a, b) => a.amount - b.amount);
    }

    return data;
  }, [transactions, filters]);

  const totals = useMemo(() => computeTotals(transactions, startingBalance), [transactions]);
  const trend = useMemo(() => balanceTrend(transactions, startingBalance), [transactions]);
  const pie = useMemo(() => spendingPieData(transactions), [transactions]);
  const categoryTotals = useMemo(() => computeCategoryTotals(transactions), [transactions]);
  const comparison = useMemo(() => monthlyComparison(transactions), [transactions]);

  const highestCategoryEntry = Object.entries(categoryTotals || {}).sort(
    (a, b) => b[1] - a[1],
  )[0];

  const categories = useMemo(() => {
    const set = new Set(transactions.map((t) => t.category));
    return Array.from(set).sort();
  }, [transactions]);

  const value = {
    role,
    setRole,
    theme,
    setTheme,
    loading,
    filters,
    setFilter,
    resetFilters,
    transactions,
    filteredTransactions,
    totals,
    trend,
    pie,
    comparison,
    highestCategoryEntry,
    categories,
    addTransaction,
    deleteTransaction,
  };

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
};

export const useFinance = () => useContext(FinanceContext);
