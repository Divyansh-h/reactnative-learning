import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Spacing, Metrics } from '../theme/colors';
import { Typography } from '../theme/typography';
import { useGreeting } from '../hooks/useGreeting';
import { useHabitsData } from '../hooks/useHabitsData';
import { useExpensesData } from '../hooks/useExpensesData';
import { useJournalData } from '../hooks/useJournalData';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

export const DashboardScreen = () => {
  const { colors, isDark } = useAppTheme();
  const { user } = useAuth();
  const { greeting, currentDate } = useGreeting();
  const { habits, toggleHabit } = useHabitsData();
  const { todayTotal } = useExpensesData();
  const { entries } = useJournalData();

  const userName = user?.email ? user.email.split('@')[0] : 'User';
  const completedToday = habits.filter(h => h.isCompletedToday).length;
  const todaysMood = entries.length > 0 ? entries[0].mood : null;

  const moodEmoji: Record<string, string> = {
    happy: '😊', neutral: '😐', sad: '😔', tired: '😴'
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <SafeAreaView style={{ flex: 1 }} edges={['top', 'left', 'right']}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          {/* ─── HEADER ─── */}
          <Animated.View entering={FadeInDown.duration(600)} style={styles.header}>
            <Text style={[Typography.caption, { color: colors.textSecondary, textTransform: 'uppercase', letterSpacing: 1 }]}>
              {currentDate}
            </Text>
            <Text style={[Typography.h1, { color: colors.textPrimary, marginTop: 4 }]}>
              {greeting}, {userName.charAt(0).toUpperCase() + userName.slice(1)}
            </Text>
          </Animated.View>

          {/* ─── STATS GRID ─── */}
          <Animated.View entering={FadeInDown.delay(100).duration(600)} style={styles.statsGrid}>
            <StatCard
              icon="checkmark-circle-outline"
              label="Habits"
              value={`${completedToday}/${habits.length}`}
              colors={colors}
            />
            <StatCard
              icon="wallet-outline"
              label="Today"
              value={`₹${todayTotal.toFixed(0)}`}
              colors={colors}
            />
            <StatCard
              icon="flame-outline"
              label="Streak"
              value={`${Math.max(...habits.map(h => h.streakCount), 0)}d`}
              colors={colors}
            />
            <StatCard
              icon="happy-outline"
              label="Mood"
              value={todaysMood ? moodEmoji[todaysMood] : '—'}
              colors={colors}
            />
          </Animated.View>

          {/* ─── RECENT HABITS ─── */}
          <Animated.View entering={FadeInDown.delay(200).duration(600)}>
            <Text style={[Typography.h3, { color: colors.textPrimary, marginBottom: Spacing.m }]}>
              Today's habits
            </Text>
            {habits.slice(0, 4).map((habit) => (
              <Pressable
                key={habit.id}
                onPress={() => toggleHabit(habit.id, habit.isCompletedToday, habit.streakCount)}
                style={({ pressed }) => [
                  styles.habitRow, 
                  { borderBottomColor: colors.border, opacity: pressed ? 0.7 : 1 }
                ]}
              >
                <View style={[styles.checkCircle, {
                  borderColor: habit.isCompletedToday ? colors.success : colors.textSecondary,
                  backgroundColor: habit.isCompletedToday ? colors.success : 'transparent',
                }]}>
                  {habit.isCompletedToday && <Ionicons name="checkmark" size={12} color={isDark ? '#000' : '#FFF'} />}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[Typography.body, {
                    color: habit.isCompletedToday ? colors.textSecondary : colors.textPrimary,
                    textDecorationLine: habit.isCompletedToday ? 'line-through' : 'none',
                  }]}>
                    {habit.title}
                  </Text>
                </View>
                <Text style={[Typography.caption, { color: colors.textSecondary }]}>
                  {habit.streakCount}d
                </Text>
              </Pressable>
            ))}
          </Animated.View>

          {/* ─── RECENT EXPENSES ─── */}
          <Animated.View entering={FadeInDown.delay(300).duration(600)} style={{ marginTop: Spacing.xl }}>
            <Text style={[Typography.h3, { color: colors.textPrimary, marginBottom: Spacing.m }]}>
              Recent spending
            </Text>
            <View style={[styles.spendingCard, { backgroundColor: colors.card }]}>
              <Text style={[{ fontSize: 32, fontWeight: '700', color: colors.textPrimary, letterSpacing: -1 }]}>
                ₹{todayTotal.toFixed(2)}
              </Text>
              <Text style={[Typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
                spent today
              </Text>
            </View>
          </Animated.View>

          {/* ─── QUOTE ─── */}
          <Animated.View entering={FadeInDown.delay(400).duration(600)} style={[styles.quoteSection]}>
            <View style={[styles.quoteLine, { backgroundColor: colors.textSecondary }]} />
            <Text style={[Typography.body, { color: colors.textSecondary, fontStyle: 'italic', marginLeft: Spacing.m }]}>
              "Small daily improvements over time lead to stunning results."
            </Text>
          </Animated.View>

        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const StatCard = ({ icon, label, value, colors }: any) => (
  <View style={[styles.statCard, { backgroundColor: colors.card }]}>
    <Ionicons name={icon} size={20} color={colors.textSecondary} />
    <Text style={[{ fontSize: 20, fontWeight: '700', color: colors.textPrimary, marginTop: 8, letterSpacing: -0.5 }]}>
      {value}
    </Text>
    <Text style={[Typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
      {label}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: {
    padding: Spacing.m,
    paddingBottom: 120,
  },
  header: {
    marginBottom: Spacing.xl,
    paddingTop: Spacing.s,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.s,
    marginBottom: Spacing.xl,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    padding: Spacing.m,
    borderRadius: Metrics.borderRadius,
    alignItems: 'flex-start',
  },
  habitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spendingCard: {
    padding: Spacing.l,
    borderRadius: Metrics.borderRadius,
  },
  quoteSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: Spacing.xl,
    paddingVertical: Spacing.m,
  },
  quoteLine: {
    width: 2,
    height: '100%',
    minHeight: 40,
    borderRadius: 1,
    opacity: 0.3,
  },
});
