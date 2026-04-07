import { useMemo } from 'react';

export interface Transaction {
  id: string;
  amount: number;
  category: string;
  date: string;
  type: 'income' | 'expense';
}

export const useFinance = (transactions: Transaction[]) => {
  const categories = ['Food', 'Home', 'Transport', 'Meals', 'Gift', 'Funds'];

  const results = useMemo(() => {
    // 1. Calculate Totals per category
    const categoryTotals = categories.reduce((acc, cat) => {
      acc[cat] = transactions
        .filter(t => t.category === cat && t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
      return acc;
    }, {} as Record<string, number>);

    // 2. Total Income
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    // 3. Total Expenses
    const totalExpense = Object.values(categoryTotals).reduce((a, b) => a + b, 0);

    // 4. Final Balance
    const balance = totalIncome - totalExpense;

    return { categoryTotals, totalIncome, totalExpense, balance };
  }, [transactions]); // Recalculate only when transactions change

  // A helper to format numbers as LKR
  const formatLKR = (val: number) => 
    `Rs. ${val.toLocaleString('en-LK', { minimumFractionDigits: 2 })}`;

  return { 
    ...results, 
    categories, 
    formatLKR 
  };
};