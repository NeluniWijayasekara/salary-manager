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
    const categoryTotals = categories.reduce((acc, cat) => {
      acc[cat] = transactions
        .filter(t => t.category === cat && t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
      return acc;
    }, {} as Record<string, number>);

    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = Object.values(categoryTotals).reduce((a, b) => a + b, 0);

    return { categoryTotals, totalIncome, totalExpense, balance: totalIncome - totalExpense };
  }, [transactions]);

  const formatLKR = (val: number) => 
    `Rs. ${val.toLocaleString('en-LK', { minimumFractionDigits: 2 })}`;

  return { ...results, categories, formatLKR };
};