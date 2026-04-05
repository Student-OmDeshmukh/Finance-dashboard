import { ShieldCheck, Eye } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

export function RoleSwitcher() {
  const { role, setRole } = useFinance();

  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white/80 px-3 py-2 shadow-sm dark:border-slate-700 dark:bg-slate-900/70">
      {role === 'Admin' ? (
        <ShieldCheck size={18} className="text-emerald-500" />
      ) : (
        <Eye size={18} className="text-slate-400" />
      )}
      <div className="flex flex-col">
        <span className="text-xs uppercase tracking-wide text-slate-400">Role</span>
        <select
          className="bg-transparent text-sm font-medium text-slate-800 outline-none dark:text-slate-100"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="Admin">Admin</option>
          <option value="Viewer">Viewer</option>
        </select>
      </div>
    </div>
  );
}
