import { where, orderBy, QueryConstraint, Timestamp } from 'firebase/firestore';
import { BaseRepository } from './BaseRepository';

export type ExpenseCategory = 'Food' | 'Travel' | 'Coffee' | 'Shopping' | 'General';

export interface ExpenseEntry {
  id: string;
  amount: number;
  category: ExpenseCategory;
  note: string;
  createdAt: any;
}

export class ExpenseRepository extends BaseRepository<ExpenseEntry> {
  constructor(userId: string) {
    super(userId, 'expenses');
  }

  /** Get expenses ordered by creation date (newest first) */
  async getAllOrdered(): Promise<ExpenseEntry[]> {
    return this.getAll(orderBy('createdAt', 'desc'));
  }

  /** Listen to expenses in real-time, ordered by date */
  listenOrdered(
    callback: (items: ExpenseEntry[]) => void,
    onError?: (error: Error) => void
  ) {
    return this.listen(callback, onError, orderBy('createdAt', 'desc'));
  }

  /** Get expenses created within a date range */
  async getByDateRange(start: Date, end: Date): Promise<ExpenseEntry[]> {
    return this.getAll(
      where('createdAt', '>=', Timestamp.fromDate(start)),
      where('createdAt', '<=', Timestamp.fromDate(end)),
      orderBy('createdAt', 'desc')
    );
  }

  /** Aggregate totals grouped by category */
  async aggregateByCategory(): Promise<Record<ExpenseCategory, number>> {
    const all = await this.getAll();
    const result: Record<string, number> = {};

    all.forEach(exp => {
      result[exp.category] = (result[exp.category] || 0) + exp.amount;
    });

    return result as Record<ExpenseCategory, number>;
  }
}
