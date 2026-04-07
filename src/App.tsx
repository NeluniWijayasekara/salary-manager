import { useState, useEffect } from 'react';
import axios from 'axios';
import { useFinance, type Transaction } from './hooks/useFinance';
import { AddTransaction } from './features/AddTransaction';
import { CategoryBreakdown } from './features/CategoryBreakdown';
import { Dashboard } from './features/Dashboard';
import { DateSelector } from './features/DateSelector';

function App() {
  const [startDate, setStartDate] = useState("2026-04-20");
  const [endDate, setEndDate] = useState("2026-05-20");
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const { categoryTotals, totalIncome, totalExpense, balance, categories, formatLKR } = useFinance(transactions);

  useEffect(() => {
    axios.get('http://localhost:5000/api/transactions')
      .then(res => setTransactions(res.data))
      .catch(err => console.error("Server error:", err));
  }, []);

  const handleAdd = async (type: 'income' | 'expense', cat: string, amt: number) => {
    const newTx = { amount: amt, category: cat, date: new Date().toISOString(), type };
    try {
      const res = await axios.post('http://localhost:5000/api/transactions', newTx);
      setTransactions([res.data, ...transactions]);
    } catch (err) { console.error("Save failed"); }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <h1 className="text-3xl font-black italic">LKR <span className="text-emerald-500">MANAGER</span></h1>
          <DateSelector start={startDate} end={endDate} onStartChange={setStartDate} onEndChange={setEndDate} />
        </header>
        <Dashboard income={totalIncome} spent={totalExpense} balance={balance} format={formatLKR} />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <AddTransaction categories={categories} onAdd={handleAdd} />
          <div className="lg:col-span-2">
            <CategoryBreakdown totals={categoryTotals} income={totalIncome} />
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;