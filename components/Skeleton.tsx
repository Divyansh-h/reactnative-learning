import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, { 
  useAnimatedStyle, 
  withRepeat, 
  withTiming, 
  Easing, 
  useSharedValue,
  FadeOutUp,
  FadeOut
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppTheme } from '../context/ThemeContext';
import { Spacing, Metrics } from '../theme/colors';

const { width: screenW } = Dimensions.get('window');

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: any;
  index?: number;
}

export const Skeleton: React.FC<SkeletonProps> = ({ 
  width = '100%', 
  height = 20, 
  borderRadius = Metrics.borderRadiusSmall,
  style,
  index = 0
}) => {
  const { isDark } = useAppTheme();
  
  const baseColor = isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.04)';
  const shimmerColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.6)';
  
  const translateX = useSharedValue(-screenW);

  useEffect(() => {
    // Continuous 1.5s Shimmer Sweep
    translateX.value = withRepeat(
      withTiming(screenW, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }]
  }));

  return (
    <Animated.View 
      exiting={FadeOut.delay(index * 150).duration(400)} 
      style={[{ width: width as any, height, borderRadius, backgroundColor: baseColor, overflow: 'hidden' }, style]}
    >
      <Animated.View style={[StyleSheet.absoluteFill, animatedStyle, { width: screenW }]}>
         <LinearGradient
            colors={[baseColor, shimmerColor, baseColor]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
         />
      </Animated.View>
    </Animated.View>
  );
};

export const CardSkeleton = ({ index = 0, style, isBento = false }: { index?: number, style?: any, isBento?: boolean }) => {
  const { colors, isDark } = useAppTheme();

  return (
    <Animated.View 
      exiting={FadeOutUp.delay(index * 150).duration(500)} // Staggered top-to-bottom removal
      style={[
        styles.card, 
        { 
          backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)', 
          borderColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
          height: isBento ? 120 : undefined,
          justifyContent: isBento ? 'space-between' : 'flex-start'
        },
        style
      ]}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: isBento ? 0 : Spacing.s }}>
        {isBento && <Skeleton width={12} height={12} borderRadius={6} style={{ marginRight: Spacing.s }} />}
        <Skeleton width="60%" height={18} />
      </View>
      <Skeleton width="100%" height={14} style={{ marginBottom: Spacing.xs }} />
      <Skeleton width="80%" height={14} />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: Metrics.borderRadius,
    borderWidth: 1,
    padding: Spacing.m,
  },
});
