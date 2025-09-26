import type { CATEGORIES } from './constants';

export type Transaction = {
  id: string;
  amount: number;
  date: Date;
  description: string;
  type: 'income' | 'expense';
  category: Category;
};

export type Category = (typeof CATEGORIES)[number];
