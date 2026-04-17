import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { FadeInLeft } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../../context/ThemeContext';
import { Typography } from '../../theme/typography';
import { Spacing, Metrics } from '../../theme/colors';
import { JournalEntry } from '../../hooks/useJournalData';
import { MOODS } from './JournalComposer';

interface TimelineCardProps {
  entry: JournalEntry;
  onDelete: (id: string) => void;
  index: number;
}

export const TimelineCard: React.FC<TimelineCardProps> = ({ entry, onDelete, index }) => {
  const { colors, isDark } = useAppTheme();
  
  // Safeguards specifically when Firebase uses a serverTimestamp which might be pending briefly as 'null' locally
  const dateObj = entry.createdAt?.toDate ? entry.createdAt.toDate() : new Date(entry.createdAt);
  const timeString = isNaN(dateObj.getTime()) ? 'Just now' : dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const dateString = isNaN(dateObj.getTime()) ? '' : dateObj.toLocaleDateString([], { month: 'short', day: 'numeric' });

  const moodData = MOODS.find(m => m.type === entry.mood) || MOODS[0];

  return (
    <Animated.View entering={FadeInLeft.delay(index * 100).duration(500).springify()} style={styles.container}>
      {/* Timeline Axis */}
      <View style={styles.timelineAxis}>
        <View style={[styles.timelineDot, { backgroundColor: colors.primary, borderColor: colors.background }]} />
        <View style={[styles.timelineLine, { backgroundColor: colors.border }]} />
      </View>

      {/* Card Content */}
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.headerRow}>
          <View style={styles.dateGroup}>
            <Text style={[Typography.h3, { marginRight: Spacing.s }]}>{moodData.emoji}</Text>
            <Text style={[Typography.caption, { color: colors.textSecondary }]}>
              {dateString} • {timeString}
            </Text>
          </View>
          <TouchableOpacity onPress={() => onDelete(entry.id)} style={styles.deleteBtn} hitSlop={{top: 10, right: 10, bottom: 10, left: 10}}>
            <Ionicons name="trash-outline" size={16} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>
        <Text style={[Typography.body, { color: colors.textPrimary, marginTop: Spacing.xs }]}>
          {entry.text}
        </Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: Spacing.m,
  },
  timelineAxis: {
    width: 30,
    alignItems: 'center',
    marginRight: Spacing.s,
  },
  timelineDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 3,
    marginTop: 4,
    zIndex: 1,
  },
  timelineLine: {
    position: 'absolute',
    top: 14,
    bottom: -Spacing.m, // Connect to next card
    width: 2,
    zIndex: 0,
  },
  card: {
    flex: 1,
    padding: Spacing.m,
    borderRadius: Metrics.borderRadius,
    borderWidth: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deleteBtn: {
    padding: 4,
  }
});
