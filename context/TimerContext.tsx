import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { AppState, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';

export type TimerPhase = 'idle' | 'focus' | 'break' | 'paused';

export interface SessionRecord {
  id: string;
  phase: 'focus' | 'break';
  durationMinutes: number;
  completedAt: string; // ISO string
}

interface TimerContextType {
  phase: TimerPhase;
  timeRemaining: number; // seconds
  totalTime: number; // seconds for the current phase
  sessionCount: number;
  sessions: SessionRecord[];
  startTimer: () => void;
  pauseTimer: () => void;
  resumeTimer: () => void;
  resetTimer: () => void;
}

const FOCUS_DURATION = 25 * 60; // 25 minutes
const BREAK_DURATION = 5 * 60;  // 5 minutes
const STORAGE_KEY = '@lifeflow_sessions';

const TimerContext = createContext<TimerContextType>({
  phase: 'idle',
  timeRemaining: FOCUS_DURATION,
  totalTime: FOCUS_DURATION,
  sessionCount: 0,
  sessions: [],
  startTimer: () => {},
  pauseTimer: () => {},
  resumeTimer: () => {},
  resetTimer: () => {},
});

export const TimerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [phase, setPhase] = useState<TimerPhase>('idle');
  const [timeRemaining, setTimeRemaining] = useState(FOCUS_DURATION);
  const [totalTime, setTotalTime] = useState(FOCUS_DURATION);
  const [sessionCount, setSessionCount] = useState(0);
  const [sessions, setSessions] = useState<SessionRecord[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pausedPhaseRef = useRef<'focus' | 'break'>('focus');

  // Load saved sessions on mount
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) setSessions(JSON.parse(raw));
      } catch (e) {
        console.warn('Failed to load session history', e);
      }
    })();
  }, []);

  // Persist sessions whenever they change
  const persistSessions = useCallback(async (updated: SessionRecord[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.warn('Failed to persist session history', e);
    }
  }, []);

  // Clear interval on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // Core countdown effect
  useEffect(() => {
    if (phase === 'focus' || phase === 'break') {
      intervalRef.current = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            clearInterval(intervalRef.current!);
            handlePhaseComplete(phase);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [phase]);

  const handlePhaseComplete = useCallback((completedPhase: 'focus' | 'break') => {
    // 3 increasing haptic pulses on finish
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setTimeout(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium), 300);
      setTimeout(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy), 600);
    }

    const record: SessionRecord = {
      id: Date.now().toString(),
      phase: completedPhase,
      durationMinutes: completedPhase === 'focus' ? 25 : 5,
      completedAt: new Date().toISOString(),
    };

    setSessions(prev => {
      const updated = [record, ...prev];
      persistSessions(updated);
      return updated;
    });

    if (completedPhase === 'focus') {
      setSessionCount(prev => prev + 1);
      // Switch to break
      setTotalTime(BREAK_DURATION);
      setTimeRemaining(BREAK_DURATION);
      setPhase('break');
    } else {
      // Break finished, go back to idle
      setTotalTime(FOCUS_DURATION);
      setTimeRemaining(FOCUS_DURATION);
      setPhase('idle');
    }
  }, [persistSessions]);

  const startTimer = useCallback(() => {
    setTotalTime(FOCUS_DURATION);
    setTimeRemaining(FOCUS_DURATION);
    setPhase('focus');
  }, []);

  const pauseTimer = useCallback(() => {
    if (phase === 'focus' || phase === 'break') {
      pausedPhaseRef.current = phase as 'focus' | 'break';
      setPhase('paused');
    }
  }, [phase]);

  const resumeTimer = useCallback(() => {
    if (phase === 'paused') {
      setPhase(pausedPhaseRef.current);
    }
  }, [phase]);

  const resetTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setPhase('idle');
    setTotalTime(FOCUS_DURATION);
    setTimeRemaining(FOCUS_DURATION);
  }, []);

  return (
    <TimerContext.Provider value={{
      phase,
      timeRemaining,
      totalTime,
      sessionCount,
      sessions,
      startTimer,
      pauseTimer,
      resumeTimer,
      resetTimer,
    }}>
      {children}
    </TimerContext.Provider>
  );
};

export const useTimer = () => useContext(TimerContext);
