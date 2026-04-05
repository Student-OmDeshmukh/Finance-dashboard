const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export const formatCurrency = (value) => currency.format(value);

export const computeTotals = (transactions, base = 0) => {
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, cur) => acc + Number(cur.amount), 0);
  const expenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, cur) => acc + Number(cur.amount), 0);
  return {
    income,
    expenses,
    balance: base + income - expenses,
    savings: income - expenses,
  };
};

export const computeCategoryTotals = (transactions) => {
  return transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
      return acc;
    }, {});
};

const monthKey = (dateStr) => {
  const d = new Date(dateStr);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
};

export const monthlySpend = (transactions) => {
  return transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => {
      const key = monthKey(t.date);
      acc[key] = (acc[key] || 0) + Number(t.amount);
      return acc;
    }, {});
};

const formatMonth = (key) => {
  if (!key) return '';
  const [year, month] = key.split('-');
  return new Date(`${year}-${month}-01`).toLocaleString('en-US', {
    month: 'short',
    year: 'numeric',
  });
};

export const balanceTrend = (transactions, base = 0) => {
  const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
  let running = base;
  const points = sorted.map((t) => {
    running += t.type === 'income' ? Number(t.amount) : -Number(t.amount);
    return { date: t.date, balance: running };
  });
  return points.map((p, idx) => ({
    label: idx % 2 === 0 ? p.date.slice(5) : '',
    balance: Math.round(p.balance),
  }));
};

export const spendingPieData = (transactions) => {
  const totals = computeCategoryTotals(transactions);
  return Object.entries(totals).map(([name, value]) => ({ name, value }));
};

export const monthlyComparison = (transactions) => {
  const spends = monthlySpend(transactions);
  const keys = Object.keys(spends).sort();
  const last = keys[keys.length - 1];
  const prev = keys[keys.length - 2];
  return {
    currentMonth: formatMonth(last),
    previousMonth: formatMonth(prev),
    currentValue: last ? spends[last] : 0,
    previousValue: prev ? spends[prev] : 0,
    delta: last && prev ? spends[last] - spends[prev] : 0,
  };
};
