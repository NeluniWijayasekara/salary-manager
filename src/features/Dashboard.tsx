// src/features/Dashboard.tsx
export const Dashboard = ({ income, spent, balance, format }: any) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
    <StatCard title="Salary / Income" value={format(income)} color="text-emerald-400" />
    <StatCard title="Total Expenses" value={format(spent)} color="text-rose-400" />
    <StatCard title="Safe to Spend" value={format(balance)} color="text-sky-400" isMain={true} />
  </div>
);

const StatCard = ({ title, value, color, isMain }: any) => (
  <div className={`p-6 rounded-2xl border ${isMain ? 'bg-emerald-500/10 border-emerald-500/50' : 'bg-slate-800 border-slate-700 shadow-xl'}`}>
    <p className="text-slate-400 text-xs uppercase tracking-widest font-bold">{title}</p>
    {/* Removed the $ sign here so the LKR formatting shows correctly */}
    <p className={`text-2xl font-black mt-2 font-mono ${color}`}>{value}</p>
  </div>
);