import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { GradientBackground } from '../components/GradientBackground';
import { Card } from '../components/Card';
import { CircularProgress } from '../components/timer/CircularProgress';
import { Typography } from '../theme/typography';
import { useAppTheme } from '../context/ThemeContext';
import { useTimer, SessionRecord } from '../context/TimerContext';
import { Spacing, Metrics } from '../theme/colors';

const formatTime = (seconds: number) => {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
};

const formatSessionDate = (iso: string) => {
  const d = new Date(iso);
  return d.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
};

export const FocusTimerScreen = () => {
  const { colors, isDark } = useAppTheme();
  const { phase, timeRemaining, totalTime, sessionCount, sessions, startTimer, pauseTimer, resumeTimer, resetTimer } = useTimer();

  const progress = totalTime > 0 ? timeRemaining / totalTime : 0;
  const isRunning = phase === 'focus' || phase === 'break';

  const phaseLabel = phase === 'focus' ? '🎯 Focus Time' 
    : phase === 'break' ? '☕ Break Time' 
    : phase === 'paused' ? '⏸ Paused' 
    : '🚀 Ready';

  const progressColor = phase === 'break' ? '#10B981' : '#8B5CF6';

  const renderSessionItem = ({ item, index }: { item: SessionRecord; index: number }) => (
    <Animated.View entering={FadeInDown.delay(index * 60).duration(300)}>
      <View style={[styles.sessionRow, { borderBottomColor: colors.border }]}>
        <View style={styles.sessionLeft}>
          <Ionicons 
            name={item.phase === 'focus' ? 'flame' : 'cafe'} 
            size={18} 
            color={item.phase === 'focus' ? '#8B5CF6' : '#10B981'} 
          />
          <Text style={[Typography.body, { color: colors.textPrimary, marginLeft: Spacing.s }]}>
            {item.phase === 'focus' ? 'Focus' : 'Break'} — {item.durationMinutes}m
          </Text>
        </View>
        <Text style={[Typography.caption, { color: colors.textSecondary }]}>
          {formatSessionDate(item.completedAt)}
        </Text>
      </View>
    </Animated.View>
  );

  return (
    <GradientBackground>
      <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
        <FlatList
          data={sessions.slice(0, 20)}
          keyExtractor={item => item.id}
          renderItem={renderSessionItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View>
              {/* Header */}
              <View style={styles.header}>
                <Text style={[Typography.h1, { color: isDark ? '#FFF' : '#1A1A2E' }]}>Focus Timer</Text>
                <Text style={[Typography.body, { color: colors.textSecondary }]}>
                  {sessionCount} sessions completed today
                </Text>
              </View>

              {/* Timer Ring */}
              <Animated.View entering={FadeInDown.delay(100).duration(600).springify()} style={styles.timerContainer}>
                <CircularProgress
                  size={260}
                  strokeWidth={14}
                  progress={progress}
                  trackColor={isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}
                  progressColor={progressColor}
                >
                  <Text style={[Typography.caption, { color: colors.textSecondary, marginBottom: 4 }]}>{phaseLabel}</Text>
                  <Text style={[styles.timerText, { color: colors.textPrimary }]}>
                    {formatTime(timeRemaining)}
                  </Text>
                </CircularProgress>
              </Animated.View>

              {/* Controls */}
              <Animated.View entering={FadeInDown.delay(200).duration(600).springify()} style={styles.controls}>
                {phase === 'idle' ? (
                  <TouchableOpacity style={[styles.primaryBtn, { backgroundColor: '#8B5CF6' }]} onPress={startTimer}>
                    <Ionicons name="play" size={28} color="#FFF" />
                    <Text style={[Typography.button, { color: '#FFF', marginLeft: Spacing.s }]}>Start Focus</Text>
                  </TouchableOpacity>
                ) : phase === 'paused' ? (
                  <View style={styles.controlRow}>
                    <TouchableOpacity style={[styles.controlBtn, { backgroundColor: '#8B5CF6' }]} onPress={resumeTimer}>
                      <Ionicons name="play" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.controlBtn, { backgroundColor: colors.error }]} onPress={resetTimer}>
                      <Ionicons name="stop" size={24} color="#FFF" />
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View style={styles.controlRow}>
                    <TouchableOpacity style={[styles.controlBtn, { backgroundColor: '#F59E0B' }]} onPress={pauseTimer}>
                      <Ionicons name="pause" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.controlBtn, { backgroundColor: colors.error }]} onPress={resetTimer}>
                      <Ionicons name="stop" size={24} color="#FFF" />
                    </TouchableOpacity>
                  </View>
                )}
              </Animated.View>

              {/* History Header */}
              {sessions.length > 0 && (
                <Text style={[Typography.h3, { color: colors.textPrimary, marginTop: Spacing.xl, marginBottom: Spacing.m }]}>
                  Session History
                </Text>
              )}
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="timer-outline" size={48} color={colors.border} />
              <Text style={[Typography.body, { color: colors.textSecondary, marginTop: Spacing.m, textAlign: 'center' }]}>
                No sessions yet.{"\n"}Start your first focus session!
              </Text>
            </View>
          }
        />
      </SafeAreaView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: Spacing.m,
    paddingTop: Spacing.m,
    paddingBottom: Spacing.xxl * 2,
  },
  header: {
    marginBottom: Spacing.l,
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  timerText: {
    fontSize: 52,
    fontWeight: '200',
    letterSpacing: 4,
  },
  controls: {
    alignItems: 'center',
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.m,
    borderRadius: 30,
  },
  controlRow: {
    flexDirection: 'row',
    gap: Spacing.m,
  },
  controlBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sessionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.m,
    borderBottomWidth: 1,
  },
  sessionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emptyState: {
    alignItems: 'center',
    marginTop: Spacing.xxl,
  },
});
