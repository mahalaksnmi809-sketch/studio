'use client';

import React, { useState, useMemo, useCallback } from 'react';
import { Header } from '@/components/app/Header';
import { BalanceOverview } from '@/components/app/BalanceOverview';
import { TransactionForm } from '@/components/app/TransactionForm';
import { TransactionList } from '@/components/app/TransactionList';
import type { Transaction } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { CategoryChart } from '@/components/app/CategoryChart';

const initialTransactions: Transaction[] = [
  {
    id: '3',
    amount: 125.5,
    date: new Date('2024-07-22T10:00:00Z'),
    description: 'Dinner with friends',
    type: 'expense',
    category: 'Food & Drink',
  },
  {
    id: '2',
    amount: 75,
    date: new Date('2024-07-21T15:30:00Z'),
    description: 'Gasoline for car',
    type: 'expense',
    category: 'Transport',
  },
  {
    id: '1',
    amount: 3500,
    date: new Date('2024-07-20T09:00:00Z'),
    description: 'Monthly Salary',
    type: 'income',
    category: 'Salary',
  },
];

export default function Home() {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const { toast } = useToast();

  const addTransaction = useCallback(
    (transaction: Omit<Transaction, 'id' | 'date'>) => {
      setTransactions((prev) => [
        { ...transaction, id: crypto.randomUUID(), date: new Date() },
        ...prev,
      ]);
      toast({
        title: 'Transaction Added',
        description: `${transaction.description} for ${formatCurrency(transaction.amount)} has been added.`,
      });
    },
    [toast]
  );

  const { totalIncome, totalExpenses, balance } = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === 'income')
      .reduce((acc, t) => acc + t.amount, 0);
    const expenses = transactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0);
    return {
      totalIncome: income,
      totalExpenses: expenses,
      balance: income - expenses,
    };
  }, [transactions]);

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl grid gap-8 lg:grid-cols-5">
          <div className="flex flex-col gap-8 lg:col-span-2">
            <BalanceOverview
              balance={balance}
              income={totalIncome}
              expenses={totalExpenses}
            />
            <TransactionForm addTransaction={addTransaction} />
          </div>
          <div className="lg:col-span-3 flex flex-col gap-8">
            <CategoryChart transactions={transactions} />
            <TransactionList transactions={transactions} />
          </div>
        </div>
      </main>
    </div>
  );
}
