import React, { memo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';
import { Card } from '../Card';
import { Typography } from '../../theme/typography';
import { Spacing, Metrics } from '../../theme/colors';
import { useAppTheme } from '../../context/ThemeContext';

export interface HabitCardProps {
  id: string;
  title: string;
  category: string;
  isCompletedToday: boolean;
  streakCount: number;
  onToggle: (id: string, currentStatus: boolean, currentStreak: number) => void;
  onDelete: (id: string) => void;
}

const getCategoryIcon = (category: string) => {
  switch(category.toLowerCase()) {
    case 'gym': return 'barbell-outline';
    case 'reading': return 'book-outline';
    case 'meditation': return 'leaf-outline';
    default: return 'star-outline';
  }
};

const HabitCardComponent: React.FC<HabitCardProps> = ({ 
  id, title, category, isCompletedToday, streakCount, onToggle, onDelete 
}) => {
  const { colors } = useAppTheme();

  const handlePress = () => {
    onToggle(id, isCompletedToday, streakCount);
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: withSpring(isCompletedToday ? 1.02 : 1) }
      ],
      opacity: withTiming(isCompletedToday ? 0.7 : 1, { duration: 300 }),
    };
  });

  const checkAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: withSpring(isCompletedToday ? 1 : 0.8) }
      ],
    };
  });

  return (
    <Animated.View style={animatedStyle}>
      <Card style={styles.cardContainer}>
        <View style={styles.leftContent}>
          <TouchableOpacity 
            style={[styles.checkbox, { borderColor: isCompletedToday ? colors.success : colors.border }]} 
            onPress={handlePress}
            activeOpacity={0.7}
          >
            {isCompletedToday && (
              <Animated.View style={checkAnimatedStyle}>
                <Ionicons name="checkmark" size={20} color={colors.success} />
              </Animated.View>
            )}
          </TouchableOpacity>
          
          <View style={styles.textContainer}>
            <Text style={[Typography.h3, { color: colors.textPrimary, textDecorationLine: isCompletedToday ? 'line-through' : 'none' }]}>
              {title}
            </Text>
            <View style={styles.metaRow}>
              <Ionicons name={getCategoryIcon(category)} size={14} color={colors.textSecondary} style={{ marginRight: 4 }} />
              <Text style={[Typography.caption, { color: colors.textSecondary, marginRight: Spacing.m }]}>
                {category}
              </Text>
              <Ionicons name="flame" size={14} color="#F97316" style={{ marginRight: 4 }} />
              <Text style={[Typography.caption, { color: '#F97316' }]}>
                {streakCount} streak
              </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity onPress={() => onDelete(id)} style={styles.deleteButton} hitSlop={{top: 10, right: 10, bottom: 10, left: 10}}>
          <Ionicons name="trash-outline" size={20} color={colors.error} />
        </TouchableOpacity>
      </Card>
    </Animated.View>
  );
};

export const HabitCard = memo(HabitCardComponent);

const styles = StyleSheet.create({
  cardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.m,
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.m,
  },
  textContainer: {
    flex: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  deleteButton: {
    padding: Spacing.xs,
  }
});
