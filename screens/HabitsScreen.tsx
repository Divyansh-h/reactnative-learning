import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { GradientBackground } from '../components/GradientBackground';
import { Typography } from '../theme/typography';
import { useAppTheme } from '../context/ThemeContext';
import { Spacing, Metrics } from '../theme/colors';
import { useHabitsData } from '../hooks/useHabitsData';
import { HabitCard } from '../components/habits/HabitCard';
import { AddHabitModal } from '../components/habits/AddHabitModal';
import { LinearGradient } from 'expo-linear-gradient';

export const HabitsScreen = () => {
  const { colors, isDark } = useAppTheme();
  const { habits, loading, addHabit, toggleHabit, deleteHabit } = useHabitsData();
  const [modalVisible, setModalVisible] = useState(false);

  // Optimizations
  const renderItem = useCallback(({ item }: any) => (
    <View style={styles.cardWrapper}>
      <HabitCard 
        {...item} 
        onToggle={toggleHabit} 
        onDelete={deleteHabit} 
      />
    </View>
  ), [toggleHabit, deleteHabit]);

  const keyExtractor = useCallback((item: any) => item.id, []);

  // Header Analytics
  const completedToday = habits.filter(h => h.isCompletedToday).length;
  const progressRatio = habits.length > 0 ? (completedToday / habits.length) * 100 : 0;

  return (
    <GradientBackground>
      <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
        
        {/* Screen Header */}
        <View style={styles.header}>
          <View>
            <Text style={[Typography.h1, { color: isDark ? '#FFF' : '#1A1A2E' }]}>Habits</Text>
            <Text style={[Typography.body, { color: colors.textSecondary }]}>Build your best self.</Text>
          </View>
          <TouchableOpacity style={[styles.addButton, { backgroundColor: colors.primary }]} onPress={() => setModalVisible(true)}>
            <Ionicons name="add" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>

        {/* Global Progress */}
        <View style={styles.progressContainer}>
          <View style={styles.progressTextRow}>
            <Text style={[Typography.caption, { color: colors.textSecondary }]}>DAILY GOAL</Text>
            <Text style={[Typography.caption, { color: colors.primary, fontWeight: 'bold' }]}>{Math.round(progressRatio)}%</Text>
          </View>
          <View style={[styles.progressBarBg, { backgroundColor: 'rgba(150,150,150,0.2)' }]}>
             <LinearGradient
                colors={['#8A4FFF', '#FFB1E1']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.progressBarFill, { width: `${progressRatio}%` }]}
              />
          </View>
        </View>

        {/* Habit List */}
        {loading ? (
          <View style={styles.centerFlex}>
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        ) : (
          <FlatList
            data={habits}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Ionicons name="leaf-outline" size={64} color={colors.border} />
                <Text style={[Typography.body, { color: colors.textSecondary, marginTop: Spacing.m, textAlign: 'center' }]}>
                  No habits tracked yet. {"\n"} Tap the + button to start growing!
                </Text>
              </View>
            }
          />
        )}

        <AddHabitModal 
          visible={modalVisible} 
          onClose={() => setModalVisible(false)} 
          onAdd={addHabit} 
        />

      </SafeAreaView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.m,
    paddingTop: Spacing.m,
    marginBottom: Spacing.m,
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  progressContainer: {
    paddingHorizontal: Spacing.m,
    marginBottom: Spacing.l,
  },
  progressTextRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  progressBarBg: {
    height: 8,
    borderRadius: 4,
    width: '100%',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  listContent: {
    paddingHorizontal: Spacing.m,
    paddingBottom: Spacing.xxl * 2, // Scroll clearance
  },
  cardWrapper: {
    marginBottom: Spacing.s,
  },
  centerFlex: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.xxl,
  }
});
