import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Swipeable } from 'react-native-gesture-handler';
import { useAppTheme } from '../../context/ThemeContext';
import { Typography } from '../../theme/typography';
import { Spacing, Metrics } from '../../theme/colors';
import { ExpenseEntry } from '../../hooks/useExpensesData';
import { useSensoryFeedback } from '../../hooks/useSensoryFeedback';

interface TransactionCardProps {
  entry: ExpenseEntry;
  onDelete: (id: string) => void;
  index: number;
}

const getCategoryColor = (category: string) => {
  switch(category) {
    case 'Food': return '#F59E0B';
    case 'Travel': return '#3B82F6';
    case 'Coffee': return '#8B5CF6';
    case 'Shopping': return '#EC4899';
    default: return '#10B981';
  }
};

export const TransactionCard: React.FC<TransactionCardProps> = ({ entry, onDelete, index }) => {
  const { colors } = useAppTheme();
  const { heavyImpact } = useSensoryFeedback();
  
  const dateObj = entry.createdAt?.toDate ? entry.createdAt.toDate() : new Date(entry.createdAt);
  const timeString = isNaN(dateObj.getTime()) ? 'Recent' : dateObj.toLocaleDateString([], { month: 'short', day: 'numeric' });
  const categoryColor = getCategoryColor(entry.category);

  const handleSwipeOpen = () => {
    // Haptic "thud" when the threshold is reached
    heavyImpact();
    onDelete(entry.id);
  };

  const renderRightActions = () => {
    return (
      <View style={[styles.deleteAction, { backgroundColor: colors.error }]}>
        <Ionicons name="trash" size={24} color="#FFF" />
      </View>
    );
  };

  return (
    <Animated.View entering={FadeInUp.delay(index * 100).duration(400).springify()} style={styles.wrapper}>
      <Swipeable 
        renderRightActions={renderRightActions}
        onSwipeableOpen={handleSwipeOpen}
        friction={2}
        rightThreshold={60}
      >
        <View style={[styles.bentoTile, colors.glass as any]}>
          <View style={styles.topRow}>
             {/* Minimalist dot glyph */}
             <View style={[styles.dot, { backgroundColor: categoryColor }]} />
             <Text style={[Typography.caption, { color: colors.textSecondary }]} numberOfLines={1}>
                {entry.category}
             </Text>
          </View>
          
          <View style={styles.bottomBlock}>
             <Text style={[Typography.h2, { color: colors.textPrimary }]} numberOfLines={1}>
               ${entry.amount.toFixed(2)}
             </Text>
             <Text style={[Typography.caption, { color: colors.textSecondary, opacity: 0.6 }]} numberOfLines={1}>
               {entry.note || timeString}
             </Text>
          </View>
        </View>
      </Swipeable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1, // Let it fill the 48% or 100% wrapper in the parent
  },
  bentoTile: {
    padding: Spacing.m,
    borderRadius: 24,
    height: 120, // fixed height gives the bento grid uniformity
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: Spacing.s,
  },
  bottomBlock: {
    marginTop: 'auto',
  },
  deleteAction: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    height: '100%',
    borderRadius: 24,
    marginLeft: Spacing.s,
  }
});
