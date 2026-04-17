import { useState, useEffect, useCallback } from 'react';
import { collection, query, orderBy, onSnapshot, addDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useAuth } from '../context/AuthContext';
import { Alert } from 'react-native';

export type MoodType = 'happy' | 'neutral' | 'sad' | 'tired';

export interface JournalEntry {
  id: string;
  mood: MoodType;
  text: string;
  createdAt: any;
}

export const useJournalData = () => {
  const { user } = useAuth();
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(true);

  // MOCK STATE FALLBACK
  const [mockEntries, setMockEntries] = useState<JournalEntry[]>([
    { 
      id: 'mock1', 
      mood: 'happy', 
      text: 'Had an amazing coffee this morning and finished the core routing architecture!', 
      createdAt: new Date(Date.now() - 3600000) 
    },
    { 
      id: 'mock2', 
      mood: 'neutral', 
      text: 'Standard day. Worked on some UI components. Nothing crazy.', 
      createdAt: new Date(Date.now() - 86400000) 
    },
    { 
      id: 'mock3', 
      mood: 'tired', 
      text: 'Stayed up way too late thinking about the implications of React reconciliation.', 
      createdAt: new Date(Date.now() - 172800000) 
    },
  ]);

  const isFirebaseActive = !!user && process.env.EXPO_PUBLIC_FIREBASE_API_KEY !== 'place_holder';

  useEffect(() => {
    if (!isFirebaseActive) {
      setEntries(mockEntries);
      setLoading(false);
      return;
    }

    if (!user) return;

    const q = query(
      collection(db, `users/${user.uid}/journal`),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedEntries = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as JournalEntry[];
      
      setEntries(fetchedEntries);
      setLoading(false);
    }, (error) => {
      console.warn("Firestore access denied. Falling back to mock data.", error);
      setEntries(mockEntries);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user, mockEntries, isFirebaseActive]);

  const addEntry = useCallback(async (mood: MoodType, text: string) => {
    if (!isFirebaseActive) {
      const newEntry: JournalEntry = { 
        id: Date.now().toString(), 
        mood, 
        text, 
        createdAt: new Date() 
      };
      setMockEntries(prev => [newEntry, ...prev]);
      return;
    }

    if (!user) return;
    try {
      await addDoc(collection(db, `users/${user.uid}/journal`), {
        mood,
        text,
        createdAt: serverTimestamp(),
      });
    } catch (e) {
      Alert.alert("Error", "Could not save journal entry.");
    }
  }, [user, isFirebaseActive]);

  const deleteEntry = useCallback(async (entryId: string) => {
    if (!isFirebaseActive) {
      setMockEntries(prev => prev.filter(e => e.id !== entryId));
      return;
    }

    if (!user) return;
    try {
      await deleteDoc(doc(db, `users/${user.uid}/journal`, entryId));
    } catch (e) {
      Alert.alert("Error", "Could not delete journal entry.");
    }
  }, [user, isFirebaseActive]);

  return {
    entries,
    loading,
    addEntry,
    deleteEntry
  };
};
