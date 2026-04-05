import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { formatCurrency } from '../utils/financeHelpers';

const palette = ['#2563eb', '#f43f5e', '#f59e0b', '#10b981', '#6366f1', '#0ea5e9', '#14b8a6'];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const entry = payload[0];
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white/90 p-3 shadow-lg backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
      <p className="text-xs text-slate-500">{entry.name}</p>
      <p className="text-base font-semibold text-slate-900 dark:text-slate-100">{formatCurrency(entry.value)}</p>
    </div>
  );
};

export function SpendingDonut({ data = [] }) {
  const hasData = data.length > 0;
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-soft dark:border-slate-800/70 dark:bg-slate-900/60">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Spending by Category</p>
        <span className="text-xs text-slate-500">Current period</span>
      </div>
      <div className="h-64">
        {!hasData ? (
          <div className="flex h-full items-center justify-center text-sm text-slate-500 dark:text-slate-400">No spending yet</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={3}
              >
                {data.map((_, idx) => (
                  <Cell key={idx} fill={palette[idx % palette.length]} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                formatter={(value) => <span className="text-slate-600 dark:text-slate-400">{value}</span>}
                iconSize={10}
                wrapperStyle={{ fontSize: 12 }}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
