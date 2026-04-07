import { useState } from 'react';

interface Props {
  categories: string[];
  onAdd: (type: 'income' | 'expense', cat: string, amt: number) => void;
}

export const AddTransaction = ({ categories, onAdd }: Props) => {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [type, setType] = useState<'income' | 'expense'>('expense');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount) return;
    onAdd(type, type === 'income' ? 'Salary' : category, Number(amount));
    setAmount('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
      <h2 className="text-xl font-bold mb-4 text-emerald-400 font-sans">Add Entry (LKR)</h2>
      <div className="flex bg-slate-900 p-1 rounded-lg mb-4">
        <button type="button" onClick={() => setType('expense')} className={`flex-1 py-2 rounded ${type === 'expense' ? 'bg-rose-500 text-white' : 'text-slate-400'}`}>Expense</button>
        <button type="button" onClick={() => setType('income')} className={`flex-1 py-2 rounded ${type === 'income' ? 'bg-emerald-500 text-white' : 'text-slate-400'}`}>Income</button>
      </div>
      <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount Rs." className="w-full bg-slate-900 border border-slate-700 p-3 rounded mb-4 outline-none focus:border-emerald-500" />
      {type === 'expense' && (
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-slate-900 border border-slate-700 p-3 rounded mb-4 outline-none">
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      )}
      <button type="submit" className={`w-full py-3 rounded font-bold ${type === 'expense' ? 'bg-rose-600' : 'bg-emerald-600'}`}>Save Entry</button>
    </form>
  );
};