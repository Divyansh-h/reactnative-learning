import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, withRepeat, withTiming, withSequence } from 'react-native-reanimated';
import { useAppTheme } from '../context/ThemeContext';
import { Spacing, Metrics } from '../theme/colors';

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: any;
}

export const Skeleton: React.FC<SkeletonProps> = ({ 
  width = '100%', 
  height = 20, 
  borderRadius = Metrics.borderRadiusSmall,
  style 
}) => {
  const { colors, isDark } = useAppTheme();
  const baseColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  const shimmerColor = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.10)';

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: withRepeat(
      withSequence(
        withTiming(1, { duration: 800 }),
        withTiming(0.4, { duration: 800 })
      ),
      -1,
      true
    ),
  }));

  return (
    <Animated.View
      style={[
        { width: width as any, height, borderRadius, backgroundColor: baseColor },
        animatedStyle,
        style,
      ]}
    />
  );
};

export const CardSkeleton = () => {
  const { colors } = useAppTheme();

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Skeleton width="60%" height={18} style={{ marginBottom: Spacing.s }} />
      <Skeleton width="100%" height={14} style={{ marginBottom: Spacing.xs }} />
      <Skeleton width="80%" height={14} />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: Metrics.borderRadius,
    borderWidth: 1,
    padding: Spacing.l,
    marginBottom: Spacing.m,
  },
});
