import React, { memo, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, withSpring, withTiming, useSharedValue, interpolate, Extrapolation } from 'react-native-reanimated';
import { Card } from '../Card';
import { Typography } from '../../theme/typography';
import { Spacing, Metrics } from '../../theme/colors';
import { useAppTheme } from '../../context/ThemeContext';
import { useSensoryFeedback } from '../../hooks/useSensoryFeedback';

export interface HabitCardProps {
  id: string;
  title: string;
  category: string;
  isCompletedToday: boolean;
  streakCount: number;
  onToggle: (id: string, currentStatus: boolean, currentStreak: number) => void;
  onDelete: (id: string) => void;
  onEdit?: (id: string) => void;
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
  id, title, category, isCompletedToday, streakCount, onToggle, onDelete, onEdit 
}) => {
  const { colors } = useAppTheme();
  const { mediumImpact, heavyImpact, warningImpact } = useSensoryFeedback();

  // Reanimated values for liquid fill & confetti
  const fillProgress = useSharedValue(isCompletedToday ? 1 : 0);
  const burstProgress = useSharedValue(0);

  useEffect(() => {
    fillProgress.value = withTiming(isCompletedToday ? 1 : 0, { duration: 400 });
  }, [isCompletedToday]);

  const handlePressIn = () => {
    mediumImpact();
  };

  const handlePress = () => {
    if (!isCompletedToday) {
      // Trigger confetti burst on completion
      burstProgress.value = 0;
      burstProgress.value = withTiming(1, { duration: 500 });
    }
    onToggle(id, isCompletedToday, streakCount);
  };

  const handleLongPress = () => {
    heavyImpact();
    if (onEdit) {
      onEdit(id);
    } else {
      Alert.alert('Edit', `Edit menu for ${title}`);
    }
  };

  const handleDelete = () => {
    warningImpact();
    onDelete(id);
  };

  // Card background shift & opacity
  const cardAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: withSpring(isCompletedToday ? 1.02 : 1) }],
      opacity: withTiming(isCompletedToday ? 0.7 : 1, { duration: 300 }),
    };
  });

  // The liquid fills up by translating ascending Y values
  const liquidStyle = useAnimatedStyle(() => {
    const translateY = interpolate(fillProgress.value, [0, 1], [28, 0], Extrapolation.CLAMP);
    return {
      transform: [{ translateY }]
    };
  });

  // 8 explosion particles
  const particles = Array.from({ length: 8 }).map((_, i) => {
    const angle = (i * Math.PI * 2) / 8;
    const particleStyle = useAnimatedStyle(() => {
      const distance = interpolate(burstProgress.value, [0, 1], [10, 35], Extrapolation.CLAMP);
      const scale = interpolate(burstProgress.value, [0, 0.5, 1], [0, 1, 0], Extrapolation.CLAMP);
      return {
        position: 'absolute',
        transform: [
          { translateX: Math.cos(angle) * distance },
          { translateY: Math.sin(angle) * distance },
          { scale }
        ]
      };
    });

    return (
      <Animated.View 
        key={i} 
        style={[particleStyle, { width: 5, height: 5, borderRadius: 2.5, backgroundColor: colors.primary }]} 
      />
    );
  });

  return (
    <Animated.View style={cardAnimatedStyle}>
      <Card style={styles.cardContainer}>
        <View style={styles.leftContent}>
          <View style={styles.checkboxWrapper}>
            {particles}
            <TouchableOpacity 
              style={[styles.checkbox, { borderColor: isCompletedToday ? colors.primary : colors.border }]} 
              onPressIn={handlePressIn}
              onPress={handlePress}
              onLongPress={handleLongPress}
              activeOpacity={0.8}
            >
              {/* Liquid fill overlay */}
              <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: colors.primary }, liquidStyle]} />
              
              <Animated.View style={{ zIndex: 1, opacity: fillProgress }}>
                <Ionicons name="checkmark" size={18} color="#FFF" />
              </Animated.View>
            </TouchableOpacity>
          </View>
          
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

        <TouchableOpacity onPress={handleDelete} style={styles.deleteButton} hitSlop={{top: 10, right: 10, bottom: 10, left: 10}}>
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
  checkboxWrapper: {
    width: 28,
    height: 28,
    marginRight: Spacing.m,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden', // contains the liquid fill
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
