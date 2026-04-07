import { useState } from 'react';

interface Props {
  categories: string[];
  onAdd: (type: 'income' | 'expense', cat: string, amt: number) => void;
}

export const AddTransaction = ({ categories, onAdd }: Props) => {
  const [amount, setAmount] = useState<string>('');
  const [category, setCategory] = useState(categories[0]);
  const [type, setType] = useState<'income' | 'expense'>('expense');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;
    
    onAdd(type, type === 'income' ? 'Salary' : category, Number(amount));
    setAmount(''); // Clear input
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-xl">
      <h2 className="text-xl font-bold mb-6 text-emerald-400 font-sans">Add Entry (LKR)</h2>
      
      <div className="space-y-4">
        {/* Type Toggle */}
        <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-700">
          <button
            type="button"
            onClick={() => setType('expense')}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${type === 'expense' ? 'bg-rose-500 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Expense
          </button>
          <button
            type="button"
            onClick={() => setType('income')}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${type === 'income' ? 'bg-emerald-500 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Income
          </button>
        </div>

        {/* Amount Input */}
        <div>
          <label className="text-xs text-slate-400 mb-1 block">Amount (Rs.)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full bg-slate-900 border border-slate-700 p-3 rounded-xl text-xl font-mono text-white outline-none focus:border-emerald-500"
          />
        </div>

        {/* Category Dropdown (Only show for expenses) */}
        {type === 'expense' && (
          <div>
            <label className="text-xs text-slate-400 mb-1 block">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 p-3 rounded-xl text-white outline-none focus:border-emerald-500 appearance-none"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        )}

        <button
          type="submit"
          className={`w-full py-4 rounded-xl font-black text-lg transition-transform active:scale-95 ${type === 'expense' ? 'bg-rose-600 hover:bg-rose-500' : 'bg-emerald-600 hover:bg-emerald-500'}`}
        >
          Confirm Entry
        </button>
      </div>
    </form>
  );
};