import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../theme/typography';
import { useAppTheme } from '../context/ThemeContext';
import { Spacing, Metrics } from '../theme/colors';
import { useHabitsData } from '../hooks/useHabitsData';
import { AddHabitModal } from '../components/habits/AddHabitModal';
import { useSensoryFeedback } from '../hooks/useSensoryFeedback';
import Animated, { FadeInDown } from 'react-native-reanimated';

export const HabitsScreen = () => {
  const { colors, isDark } = useAppTheme();
  const { habits, loading, addHabit, toggleHabit, deleteHabit } = useHabitsData();
  const [modalVisible, setModalVisible] = useState(false);
  const { successImpact, lightImpact } = useSensoryFeedback();

  const completedToday = habits.filter(h => h.isCompletedToday).length;
  const progressRatio = habits.length > 0 ? completedToday / habits.length : 0;

  const renderItem = useCallback(({ item, index }: any) => (
    <Animated.View entering={FadeInDown.delay(index * 50).duration(400)}>
      <TouchableOpacity
        style={[styles.habitRow, { borderBottomColor: colors.border }]}
        onPress={() => {
          item.isCompletedToday ? lightImpact() : successImpact();
          toggleHabit(item.id, item.isCompletedToday, item.streakCount);
        }}
        onLongPress={() => deleteHabit(item.id)}
        activeOpacity={0.6}
      >
        {/* Check Circle */}
        <View style={[styles.checkCircle, {
          borderColor: item.isCompletedToday ? colors.success : (isDark ? '#48484A' : '#C7C7CC'),
          backgroundColor: item.isCompletedToday ? colors.success : 'transparent',
        }]}>
          {item.isCompletedToday && <Ionicons name="checkmark" size={14} color={isDark ? '#000' : '#FFF'} />}
        </View>

        {/* Content */}
        <View style={{ flex: 1 }}>
          <Text style={[Typography.body, {
            color: item.isCompletedToday ? colors.textSecondary : colors.textPrimary,
            textDecorationLine: item.isCompletedToday ? 'line-through' : 'none',
          }]}>
            {item.title}
          </Text>
          <Text style={[Typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
            {item.category}
          </Text>
        </View>

        {/* Streak Badge */}
        {item.streakCount > 0 && (
          <View style={styles.streakBadge}>
            <Ionicons name="flame-outline" size={12} color={colors.textSecondary} />
            <Text style={[Typography.caption, { color: colors.textSecondary, marginLeft: 2 }]}>
              {item.streakCount}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </Animated.View>
  ), [toggleHabit, deleteHabit, colors, isDark]);

  const keyExtractor = useCallback((item: any) => item.id, []);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <SafeAreaView style={{ flex: 1 }} edges={['top', 'left', 'right']}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[Typography.h1, { color: colors.textPrimary }]}>Habits</Text>
            <Text style={[Typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
              {completedToday} of {habits.length} complete
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: colors.textPrimary }]}
            onPress={() => { lightImpact(); setModalVisible(true); }}
            activeOpacity={0.7}
          >
            <Ionicons name="add" size={20} color={isDark ? '#000' : '#FFF'} />
          </TouchableOpacity>
        </View>

        {/* Progress */}
        <View style={styles.progressWrapper}>
          <View style={[styles.progressBg, { backgroundColor: isDark ? '#1C1C1E' : '#F2F2F7' }]}>
            <View style={[styles.progressFill, {
              width: `${progressRatio * 100}%`,
              backgroundColor: colors.textPrimary,
            }]} />
          </View>
        </View>

        {/* List */}
        <FlatList
          data={habits}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="add-circle-outline" size={48} color={colors.border} />
              <Text style={[Typography.body, { color: colors.textSecondary, marginTop: Spacing.m, textAlign: 'center' }]}>
                No habits yet{'\n'}Tap + to start tracking
              </Text>
            </View>
          }
        />

        <AddHabitModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          onAdd={addHabit}
        />
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.m,
    paddingTop: Spacing.m,
    paddingBottom: Spacing.s,
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressWrapper: {
    paddingHorizontal: Spacing.m,
    paddingBottom: Spacing.m,
  },
  progressBg: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  listContent: {
    paddingHorizontal: Spacing.m,
    paddingBottom: 120,
  },
  habitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 14,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 80,
  },
});
