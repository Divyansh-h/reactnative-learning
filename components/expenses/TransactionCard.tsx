import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInLeft } from 'react-native-reanimated';
import { useAppTheme } from '../../context/ThemeContext';
import { Typography } from '../../theme/typography';
import { Spacing, Metrics } from '../../theme/colors';
import { ExpenseEntry, ExpenseCategory } from '../../hooks/useExpensesData';
import { Card } from '../Card';

interface TransactionCardProps {
  entry: ExpenseEntry;
  onDelete: (id: string) => void;
  index: number;
}

const getCategoryDetails = (category: string) => {
  switch(category) {
    case 'Food': return { icon: 'fast-food', color: '#F59E0B' };
    case 'Travel': return { icon: 'airplane', color: '#3B82F6' };
    case 'Coffee': return { icon: 'cafe', color: '#8B5CF6' };
    case 'Shopping': return { icon: 'bag-handle', color: '#EC4899' };
    default: return { icon: 'receipt', color: '#10B981' };
  }
};

export const TransactionCard: React.FC<TransactionCardProps> = ({ entry, onDelete, index }) => {
  const { colors } = useAppTheme();
  
  const dateObj = entry.createdAt?.toDate ? entry.createdAt.toDate() : new Date(entry.createdAt);
  const timeString = isNaN(dateObj.getTime()) ? 'Recent' : dateObj.toLocaleDateString([], { month: 'short', day: 'numeric' });
  const { icon, color } = getCategoryDetails(entry.category);

  return (
    <Animated.View entering={FadeInLeft.delay(index * 100).duration(400).springify()} style={styles.wrapper}>
      <Card style={styles.cardContainer}>
        <View style={styles.leftSection}>
          <View style={[styles.iconBox, { backgroundColor: color + '20' }]}>
            <Ionicons name={icon as any} size={22} color={color} />
          </View>
          <View style={styles.textStack}>
            <Text style={[Typography.h3, { color: colors.textPrimary }]} numberOfLines={1}>
              {entry.category}
            </Text>
            <Text style={[Typography.caption, { color: colors.textSecondary }]} numberOfLines={1}>
              {entry.note || 'No note'} • {timeString}
            </Text>
          </View>
        </View>

        <View style={styles.rightSection}>
          <Text style={[Typography.h2, { color: colors.textPrimary, marginBottom: 2 }]}>
            ${entry.amount.toFixed(2)}
          </Text>
          <TouchableOpacity onPress={() => onDelete(entry.id)} hitSlop={{top: 10, right: 10, bottom: 10, left: 10}}>
            <Ionicons name="trash-outline" size={16} color={colors.error} />
          </TouchableOpacity>
        </View>
      </Card>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: Spacing.s,
  },
  cardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.m,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: Spacing.m,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.m,
  },
  textStack: {
    flex: 1,
  },
  rightSection: {
    alignItems: 'flex-end',
  }
});
