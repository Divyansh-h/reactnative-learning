import { useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { JournalEntry, MoodType, JournalRepository } from '../services/repositories/JournalRepository';
import { isFirebaseActive } from '../services/firebase';
import { useToast } from '../context/ToastContext';

export { JournalEntry, MoodType };

export const useJournalData = () => {
  const { user } = useAuth();
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const repoRef = useRef<JournalRepository | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    if (!user) {
      setEntries([]);
      setLoading(false);
      return;
    }

    if (!isFirebaseActive) {
      console.warn("Firebase not active. Journal entries will not sync.");
      setLoading(false);
      return;
    }

    repoRef.current = new JournalRepository(user.uid);
    setLoading(true);

    const unsubscribe = repoRef.current.listenOrdered(
      (data) => {
        setEntries(data);
        setLoading(false);
      },
      (error) => {
        console.warn("Journal Sync Error:", error.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const addEntry = useCallback(async (mood: MoodType, text: string) => {
    if (!repoRef.current) return;
    try {
      await repoRef.current.create({
        mood,
        text,
      });
      showToast('Reflection saved', 'success');
    } catch (error: any) {
      console.warn('Failed to add entry:', error.message);
      showToast('Firebase permissions denied', 'error');
    }
  }, [showToast]);

  const deleteEntry = useCallback(async (entryId: string) => {
    if (!repoRef.current) return;
    try {
      await repoRef.current.delete(entryId);
      showToast('Reflection deleted', 'success');
    } catch (error: any) {
      console.warn('Failed to delete entry:', error.message);
      showToast('Delete denied by Firebase', 'error');
    }
  }, [showToast]);

  return { entries, loading, addEntry, deleteEntry };
};
