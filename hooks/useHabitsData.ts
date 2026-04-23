import { useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { Habit, HabitRepository } from '../services/repositories/HabitRepository';
import { isFirebaseActive, auth } from '../services/firebase';
import { useToast } from '../context/ToastContext';

export { Habit };

export const useHabitsData = () => {
  const { user } = useAuth();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);
  const repoRef = useRef<HabitRepository | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    if (!user) {
      setHabits([]);
      setLoading(false);
      return;
    }

    if (!isFirebaseActive) {
      console.warn("Firebase not active (could be missing config). Habits will not sync.");
      setLoading(false);
      return;
    }

    // Initialize backend
    repoRef.current = new HabitRepository(user.uid);
    setLoading(true);

    const unsubscribe = repoRef.current.listen(
      (data) => {
        setHabits(data);
        setLoading(false);
      },
      (error) => {
        console.warn("Habit Sync Error:", error.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const addHabit = useCallback(async (title: string, category: string) => {
    if (!repoRef.current) return;
    try {
      await repoRef.current.create({
        title,
        category,
        isCompletedToday: false,
        streakCount: 0,
      });
      showToast('Habit tracked', 'success');
    } catch (error: any) {
      console.warn('Failed to add habit:', error.message);
      showToast('Firebase permissions denied', 'error');
    }
  }, [showToast]);

  const toggleHabit = useCallback(async (habitId: string, currentStatus: boolean, currentStreak: number) => {
    if (!repoRef.current) return;
    try {
      await repoRef.current.toggleCompletion(habitId, currentStatus, currentStreak);
      // Optional explicit haptic/toast handled by UI component usually, to avoid spam
    } catch (error: any) {
      console.warn('Failed to toggle habit:', error.message);
      showToast('Action denied by Firebase rules', 'error');
    }
  }, [showToast]);

  const deleteHabit = useCallback(async (habitId: string) => {
    if (!repoRef.current) return;
    try {
      await repoRef.current.delete(habitId);
      showToast('Habit deleted', 'success');
    } catch (error: any) {
      console.warn('Failed to delete habit:', error.message);
      showToast('Delete denied by Firebase', 'error');
    }
  }, [showToast]);

  return { habits, loading, addHabit, toggleHabit, deleteHabit };
};
