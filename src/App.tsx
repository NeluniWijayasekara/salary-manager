import { useState } from 'react';
import { useFinance, type Transaction } from './hooks/useFinance';
import { DateSelector } from './features/DateSelector';
import { Dashboard } from './features/Dashboard';
import { CategoryBreakdown } from './features/CategoryBreakdown';
import { AddTransaction } from './features/AddTransaction'; // NEW

function App() {
  const [startDate, setStartDate] = useState("2026-04-20");
  const [endDate, setEndDate] = useState("2026-05-20");
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const { categoryTotals, totalIncome, totalExpense, balance, categories } = useFinance(transactions);

  const handleAdd = (type: 'income' | 'expense', cat: string, amt: number) => {
    const newTx: Transaction = {
      id: Date.now().toString(),
      amount: amt,
      category: cat,
      date: new Date().toISOString(),
      type
    };
    setTransactions([newTx, ...transactions]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-10 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <h1 className="text-4xl font-black tracking-tighter italic">LKR <span className="text-emerald-500 italic">MANAGER</span></h1>
          <DateSelector start={startDate} end={endDate} onStartChange={setStartDate} onEndChange={setEndDate} />
        </header>

        {/* Change "$" to "Rs." inside Dashboard component props if needed */}
        <Dashboard income={`Rs. ${totalIncome}`} spent={`Rs. ${totalExpense}`} balance={`Rs. ${balance}`} />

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