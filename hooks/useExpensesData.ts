import { useState, useEffect, useCallback, useMemo } from 'react';
import { collection, query, orderBy, onSnapshot, addDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useAuth } from '../context/AuthContext';
import { Alert } from 'react-native';

export type ExpenseCategory = 'Food' | 'Travel' | 'Coffee' | 'Shopping' | 'General';

export interface ExpenseEntry {
  id: string;
  amount: number;
  category: ExpenseCategory;
  note: string;
  createdAt: any;
}

export const useExpensesData = () => {
  const { user } = useAuth();
  const [expenses, setExpenses] = useState<ExpenseEntry[]>([]);
  const [loading, setLoading] = useState(true);

  // MOCK STATE FALLBACK
  const [mockExpenses, setMockExpenses] = useState<ExpenseEntry[]>([
    { id: '1', amount: 4.50, category: 'Coffee', note: 'Morning Latte', createdAt: new Date() },
    { id: '2', amount: 24.00, category: 'Food', note: 'Lunch with team', createdAt: new Date() },
    { id: '3', amount: 80.00, category: 'Shopping', note: 'New headphones', createdAt: new Date(Date.now() - 86400000 * 2) },
    { id: '4', amount: 15.00, category: 'Travel', note: 'Uber to office', createdAt: new Date(Date.now() - 86400000 * 5) }
  ]);

  const isFirebaseActive = !!user && process.env.EXPO_PUBLIC_FIREBASE_API_KEY !== 'place_holder';

  useEffect(() => {
    if (!isFirebaseActive) {
      setExpenses(mockExpenses);
      setLoading(false);
      return;
    }
    if (!user) return;

    const q = query(
      collection(db, `users/${user.uid}/expenses`),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetched = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as ExpenseEntry[];
      
      setExpenses(fetched);
      setLoading(false);
    }, (error) => {
      console.warn("Firestore access denied. Falling back to mock expenses.", error);
      setExpenses(mockExpenses);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user, mockExpenses, isFirebaseActive]);

  const addExpense = useCallback(async (amount: number, category: ExpenseCategory, note: string) => {
    if (!isFirebaseActive) {
      const newEntry: ExpenseEntry = { 
        id: Date.now().toString(), 
        amount, 
        category, 
        note, 
        createdAt: new Date() 
      };
      setMockExpenses(prev => [newEntry, ...prev]);
      return;
    }

    if (!user) return;
    try {
      await addDoc(collection(db, `users/${user.uid}/expenses`), {
        amount,
        category,
        note,
        createdAt: serverTimestamp(),
      });
    } catch (e) {
      Alert.alert("Error", "Could not save expense.");
    }
  }, [user, isFirebaseActive]);

  const deleteExpense = useCallback(async (expenseId: string) => {
    if (!isFirebaseActive) {
      setMockExpenses(prev => prev.filter(e => e.id !== expenseId));
      return;
    }
    if (!user) return;
    try {
      await deleteDoc(doc(db, `users/${user.uid}/expenses`, expenseId));
    } catch (e) {
      Alert.alert("Error", "Could not delete expense.");
    }
  }, [user, isFirebaseActive]);

  // Aggregation Math
  const { todayTotal, weeklyTotal } = useMemo(() => {
    let today = 0;
    let week = 0;
    
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const startOfWeek = startOfToday - (now.getDay() * 86400000); // Rough week start approximation

    expenses.forEach(exp => {
      const recordTime = exp.createdAt?.toDate ? exp.createdAt.toDate().getTime() : new Date(exp.createdAt).getTime();
      
      if (recordTime >= startOfToday) {
        today += exp.amount;
      }
      if (recordTime >= startOfWeek) {
        week += exp.amount;
      }
    });

    return { todayTotal: today, weeklyTotal: week };
  }, [expenses]);

  return {
    expenses,
    loading,
    addExpense,
    deleteExpense,
    todayTotal,
    weeklyTotal
  };
};
