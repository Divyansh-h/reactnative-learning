import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { ExpenseRepository, ExpenseEntry, ExpenseCategory } from '../services/repositories/ExpenseRepository';
import { isFirebaseActive } from '../services/firebase';
import { useToast } from '../context/ToastContext';

export { ExpenseCategory, ExpenseEntry };

export const useExpensesData = () => {
  const { user } = useAuth();
  const [expenses, setExpenses] = useState<ExpenseEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const repoRef = useRef<ExpenseRepository | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    if (!user) {
      setExpenses([]);
      setLoading(false);
      return;
    }

    if (!isFirebaseActive) {
       console.warn("Firebase not active. Expenses will not sync.");
       setLoading(false);
       return;
    }

    repoRef.current = new ExpenseRepository(user.uid);
    setLoading(true);

    const unsubscribe = repoRef.current.listenOrdered(
      (data) => {
        setExpenses(data);
        setLoading(false);
      },
      (error) => {
        console.warn("Expense Sync Error:", error.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const addExpense = useCallback(async (amount: number, category: ExpenseCategory, note: string) => {
    if (!repoRef.current) return;
    try {
      await repoRef.current.create({
        amount,
        category,
        note,
      });
      showToast('Expense recorded', 'success');
    } catch (error: any) {
      console.warn('Failed to add expense:', error.message);
      showToast('Firebase permissions denied', 'error');
    }
  }, [showToast]);

  const deleteExpense = useCallback(async (expenseId: string) => {
    if (!repoRef.current) return;
    try {
      await repoRef.current.delete(expenseId);
      showToast('Expense deleted', 'success');
    } catch (error: any) {
      console.warn('Failed to delete expense:', error.message);
      showToast('Delete denied by Firebase', 'error');
    }
  }, [showToast]);

  const { todayTotal, weeklyTotal } = useMemo(() => {
    let today = 0;
    let week = 0;
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const startOfWeek = startOfToday - (now.getDay() * 86400000);

    expenses.forEach(exp => {
      // Firebase Timestamps have toMillis() otherwise it's just a Date
      const t = typeof exp.createdAt?.toMillis === 'function' ? exp.createdAt.toMillis() : new Date(exp.createdAt).getTime();
      
      if (t >= startOfToday) today += exp.amount;
      if (t >= startOfWeek) week += exp.amount;
    });
    return { todayTotal: today, weeklyTotal: week };
  }, [expenses]);

  return { expenses, loading, addExpense, deleteExpense, todayTotal, weeklyTotal };
};
