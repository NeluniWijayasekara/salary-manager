import { useState } from "react";

function App() {
  const [salary, setSalary] = useState<number>(0);
  const [otherIncome, setOtherIncome] = useState<number>(0);
  
  // Default categories
  const [categories, setCategories] = useState([
    { id: 1, name: "Rent & Bills", spent: 0 },
    { id: 2, name: "Food", spent: 0 },
    { id: 3, name: "Transport", spent: 0 },
    { id: 4, name: "Fun/Other", spent: 0 },
  ]);

  const totalIncome = Number(salary) + Number(otherIncome);
  const totalSpent = categories.reduce((acc, cat) => acc + cat.spent, 0);
  const remaining = totalIncome - totalSpent;
  const dailyBudget = remaining > 0 ? (remaining / 30).toFixed(2) : 0;

  const updateSpent = (id: number, value: string) => {
    setCategories(categories.map(cat => 
      cat.id === id ? { ...cat, spent: Number(value) } : cat
    ));
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 font-sans">
      <div className="max-w-5xl mx-auto">
        
        {/* TOP STATS BAR */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <p className="text-slate-400 text-sm">Total Income</p>
            <p className="text-2xl font-bold text-emerald-400">${totalIncome}</p>
          </div>
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <p className="text-slate-400 text-sm">Total Expenses</p>
            <p className="text-2xl font-bold text-rose-400">${totalSpent}</p>
          </div>
          <div className="bg-emerald-500 p-6 rounded-2xl text-slate-900 shadow-lg shadow-emerald-500/20">
            <p className="text-emerald-900/70 text-sm font-bold">Daily Allowance (30 Days)</p>
            <p className="text-3xl font-black">${dailyBudget}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT: INPUTS */}
          <div className="lg:col-span-1 space-y-6">
            <section className="bg-slate-800 p-6 rounded-xl border border-slate-700">
              <h2 className="text-lg font-bold mb-4">Incomes</h2>
              <input 
                type="number" placeholder="Main Salary"
                className="w-full bg-slate-900 p-3 rounded mb-3 border border-slate-700 focus:border-emerald-500 outline-none"
                onChange={(e) => setSalary(Number(e.target.value))}
              />
              <input 
                type="number" placeholder="Other Income"
                className="w-full bg-slate-900 p-3 rounded border border-slate-700 focus:border-emerald-500 outline-none"
                onChange={(e) => setOtherIncome(Number(e.target.value))}
              />
            </section>

            <section className="bg-slate-800 p-6 rounded-xl border border-slate-700">
              <h2 className="text-lg font-bold mb-4">Fixed Expenses</h2>
              {categories.map(cat => (
                <div key={cat.id} className="mb-4">
                  <label className="text-xs text-slate-400">{cat.name}</label>
                  <input 
                    type="number" 
                    className="w-full bg-slate-900 p-2 rounded border border-slate-700 text-rose-300"
                    onChange={(e) => updateSpent(cat.id, e.target.value)}
                  />
                </div>
              ))}
            </section>
          </div>

          {/* RIGHT: 30 DAY VISUALIZER */}
          <div className="lg:col-span-2">
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
              <h2 className="text-xl font-bold mb-6">30-Day Budget Grid</h2>
              <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-3">
                {Array.from({ length: 30 }).map((_, i) => (
                  <div key={i} className="group relative">
                    <div className="aspect-square bg-slate-900 border border-slate-700 rounded flex flex-col items-center justify-center hover:bg-emerald-500/20 hover:border-emerald-500 transition-all cursor-pointer">
                      <span className="text-[10px] text-slate-500">Day</span>
                      <span className="text-sm font-bold">{i + 1}</span>
                    </div>
                    {/* Tooltip on hover */}
                    <div className="absolute bottom-full mb-2 hidden group-hover:block bg-white text-slate-900 text-[10px] p-1 rounded shadow-xl">
                      Limit: ${dailyBudget}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-slate-400 italic">
                * This grid shows your spending capacity per day based on what's left after your fixed categories.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;