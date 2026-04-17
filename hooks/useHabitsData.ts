import { useState, useEffect, useCallback } from 'react';
import { collection, query, onSnapshot, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useAuth } from '../context/AuthContext';
import { Alert } from 'react-native';

export interface Habit {
  id: string;
  title: string;
  category: string; // e.g. "Gym", "Reading"
  isCompletedToday: boolean;
  streakCount: number;
  createdAt: any;
}

export const useHabitsData = () => {
  const { user } = useAuth();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);

  // MOCK STATE FALLBACK (If Firebase is unconfigured)
  const [mockHabits, setMockHabits] = useState<Habit[]>([
    { id: 'mock1', title: 'Read 10 pages', category: 'Reading', isCompletedToday: false, streakCount: 2, createdAt: new Date() },
    { id: 'mock2', title: 'Morning Workout', category: 'Gym', isCompletedToday: true, streakCount: 5, createdAt: new Date() },
    { id: 'mock3', title: 'Meditate 10 mins', category: 'Meditation', isCompletedToday: false, streakCount: 0, createdAt: new Date() },
  ]);
  const isFirebaseActive = !!user && process.env.EXPO_PUBLIC_FIREBASE_API_KEY !== 'place_holder';

  useEffect(() => {
    if (!isFirebaseActive) {
      setHabits(mockHabits);
      setLoading(false);
      return;
    }

    if (!user) return;

    // Listen to actual Firestore
    const q = query(collection(db, `users/${user.uid}/habits`));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedHabits = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Habit[];
      
      setHabits(fetchedHabits);
      setLoading(false);
    }, (error) => {
      console.warn("Firestore access denied or unconfigured. Falling back to mock data.", error);
      setHabits(mockHabits);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user, mockHabits, isFirebaseActive]);

  const addHabit = useCallback(async (title: string, category: string) => {
    if (!isFirebaseActive) {
      const newHabit: Habit = { id: Date.now().toString(), title, category, isCompletedToday: false, streakCount: 0, createdAt: new Date() };
      setMockHabits(prev => [...prev, newHabit]);
      return;
    }

    if (!user) return;
    try {
      await addDoc(collection(db, `users/${user.uid}/habits`), {
        title,
        category,
        isCompletedToday: false,
        streakCount: 0,
        createdAt: serverTimestamp(),
      });
    } catch (e) {
      Alert.alert("Error", "Could not add habit.");
    }
  }, [user, isFirebaseActive]);

  const toggleHabit = useCallback(async (habitId: string, currentStatus: boolean, currentStreak: number) => {
    const newStatus = !currentStatus;
    const newStreak = newStatus ? currentStreak + 1 : Math.max(0, currentStreak - 1);

    if (!isFirebaseActive) {
      setMockHabits(prev => prev.map(h => h.id === habitId ? { ...h, isCompletedToday: newStatus, streakCount: newStreak } : h));
      return;
    }

    if (!user) return;
    try {
      await updateDoc(doc(db, `users/${user.uid}/habits`, habitId), {
        isCompletedToday: newStatus,
        streakCount: newStreak
      });
    } catch (e) {
      Alert.alert("Error", "Could not update habit.");
    }
  }, [user, isFirebaseActive]);

  const deleteHabit = useCallback(async (habitId: string) => {
    if (!isFirebaseActive) {
      setMockHabits(prev => prev.filter(h => h.id !== habitId));
      return;
    }

    if (!user) return;
    try {
      await deleteDoc(doc(db, `users/${user.uid}/habits`, habitId));
    } catch (e) {
      Alert.alert("Error", "Could not delete habit.");
    }
  }, [user, isFirebaseActive]);

  return {
    habits,
    loading,
    addHabit,
    toggleHabit,
    deleteHabit
  };
};
