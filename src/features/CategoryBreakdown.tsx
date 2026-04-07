// src/features/CategoryBreakdown.tsx
interface Props {
  totals: Record<string, number>;
  income: number;
}

export const CategoryBreakdown = ({ totals, income }: Props) => (
  <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 h-full">
    <h2 className="text-xl font-bold mb-6 text-emerald-400">Expense Analysis (LKR)</h2>
    <div className="space-y-6">
      {Object.entries(totals).map(([name, amount]) => {
        const percentage = income > 0 ? (amount / income) * 100 : 0;
        return (
          <div key={name}>
            <div className="flex justify-between text-sm mb-2">
              <span className="font-medium">{name}</span>
              {/* Added Rs. prefix for category amounts */}
              <span className="text-slate-400 font-mono">Rs. {amount.toLocaleString()}</span>
            </div>
            <div className="w-full bg-slate-900 rounded-full h-3 overflow-hidden border border-slate-700">
              <div 
                className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full transition-all duration-700" 
                style={{ width: `${Math.min(percentage, 100)}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  </div>
);