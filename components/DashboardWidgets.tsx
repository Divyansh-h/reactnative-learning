import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../context/ThemeContext';
import { Card } from './Card';
import { Typography } from '../theme/typography';
import { Spacing, Metrics, Gradients } from '../theme/colors';
import { fetchDailyQuote, QuoteData } from '../services/quotes';
import { LinearGradient } from 'expo-linear-gradient';

export const QuoteCard = () => {
  const { colors } = useAppTheme();
  const [quote, setQuote] = useState<QuoteData | null>(null);

  useEffect(() => {
    fetchDailyQuote().then(setQuote);
  }, []);

  return (
    <LinearGradient
      colors={Gradients.secondary}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradientCard}
    >
      <Ionicons name="sparkles" size={20} color="#FFF" style={{ marginBottom: Spacing.xs }} />
      {quote ? (
        <>
          <Text style={[Typography.body, { color: '#FFF', fontStyle: 'italic', marginBottom: Spacing.s }]}>
            "{quote.text}"
          </Text>
          <Text style={[Typography.caption, { color: 'rgba(255,255,255,0.8)', textAlign: 'right' }]}>
            - {quote.author}
          </Text>
        </>
      ) : (
        <Text style={[Typography.body, { color: '#FFF' }]}>Loading inspiration...</Text>
      )}
    </LinearGradient>
  );
};

export const WeatherCard = () => {
  const { colors } = useAppTheme();
  // Mock data for weather
  const mockTemp = 24;
  const mockStatus = 'Partly Cloudy';

  return (
    <Card style={styles.flexCard}>
      <View style={styles.rowBetween}>
        <View>
          <Text style={[Typography.caption, { color: colors.textSecondary }]}>Today's Weather</Text>
          <View style={[styles.rowCenter, { marginTop: Spacing.xs }]}>
            <Text style={[Typography.h2, { color: colors.textPrimary, marginRight: Spacing.s }]}>{mockTemp}°C</Text>
            <Text style={[Typography.body, { color: colors.textSecondary }]}>{mockStatus}</Text>
          </View>
        </View>
        <Ionicons name="partly-sunny" size={40} color={colors.primary} />
      </View>
    </Card>
  );
};

export const QuickStatGrid = () => {
  const { colors } = useAppTheme();

  return (
    <View style={styles.gridContainer}>
      <View style={[styles.gridItem, colors.glass as any, { borderRadius: 24, padding: 16 }]}>
        <View style={styles.rowBetween}>
          <Text style={[Typography.caption, { color: colors.textSecondary }]}>Water</Text>
          <Ionicons name="water" size={16} color="#3B82F6" />
        </View>
        <Text style={[Typography.h2, { color: colors.textPrimary, marginTop: 8 }]}>3 / 8</Text>
        <Text style={[Typography.caption, { color: colors.textSecondary }]}>Glasses</Text>
      </View>

      <View style={[styles.gridItem, colors.glass as any, { borderRadius: 24, padding: 16 }]}>
        <View style={styles.rowBetween}>
          <Text style={[Typography.caption, { color: colors.textSecondary }]}>Focus</Text>
          <Ionicons name="timer" size={16} color="#EF4444" />
        </View>
        <Text style={[Typography.h2, { color: colors.textPrimary, marginTop: 8 }]}>45m</Text>
        <Text style={[Typography.caption, { color: colors.textSecondary }]}>Deep Work</Text>
      </View>
    </View>
  );
};

export const HabitProgressCard = () => {
  const { colors } = useAppTheme();
  
  return (
    <Card>
      <View style={styles.rowBetween}>
        <Text style={[Typography.body, { color: colors.textPrimary, fontWeight: '600' as const }]}>Habit Progress</Text>
        <Text style={[Typography.body, { color: colors.primary }]}>65%</Text>
      </View>
      <View style={[styles.progressBarBg, { backgroundColor: colors.border, marginTop: Spacing.s }]}>
        <LinearGradient
          colors={Gradients.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.progressBarFill, { width: '65%' }]}
        />
      </View>
    </Card>
  );
};

export const TasksPreviewCard = () => {
  const { colors } = useAppTheme();
  const tasks = [
    { title: "Review product roadmap", done: true },
    { title: "Drink green tea", done: false },
    { title: "Evening meditation", done: false },
  ];

  return (
    <Card>
      <Text style={[Typography.body, { color: colors.textPrimary, fontWeight: '600' as const, marginBottom: Spacing.m }]}>
        Today's Focus
      </Text>
      {tasks.map((task, i) => (
        <View key={i} style={[styles.taskRow, { borderBottomColor: i === tasks.length-1 ? 'transparent' : colors.border }]}>
          <Ionicons 
            name={task.done ? "checkmark-circle" : "ellipse-outline"} 
            size={22} 
            color={task.done ? colors.success : colors.textSecondary} 
          />
          <Text style={[
            Typography.body, 
            { color: task.done ? colors.textSecondary : colors.textPrimary, marginLeft: Spacing.m, textDecorationLine: task.done ? 'line-through' : 'none' }
          ]}>
            {task.title}
          </Text>
        </View>
      ))}
    </Card>
  );
};

const styles = StyleSheet.create({
  gradientCard: {
    padding: Spacing.l,
    borderRadius: Metrics.borderRadius,
    marginVertical: Spacing.s,
    overflow: 'hidden',
  },
  flexCard: {
    padding: Spacing.m,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gridContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  gridItem: {
    flex: 0.48,
    padding: Spacing.m,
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
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.s,
    borderBottomWidth: 1,
  }
});
