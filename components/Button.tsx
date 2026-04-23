import React from 'react';
import { Pressable, Text, StyleSheet, ActivityIndicator, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { useAppTheme } from '../context/ThemeContext';
import { Metrics, Spacing } from '../theme/colors';
import { Typography } from '../theme/typography';
import { useSensoryFeedback } from '../hooks/useSensoryFeedback';

interface ButtonProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline';
  loading?: boolean;
  onPress?: () => void;
  disabled?: boolean;
  style?: ViewStyle | ViewStyle[];
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const Button: React.FC<ButtonProps> = ({ 
  title, 
  variant = 'primary', 
  loading = false, 
  style, 
  disabled,
  onPress,
}) => {
  const { colors } = useAppTheme();
  const { lightImpact } = useSensoryFeedback();
  
  const scaleAnim = useSharedValue(1);

  const getBackgroundColor = () => {
    if (variant === 'outline') return 'transparent';
    if (variant === 'secondary') return colors.card;
    return colors.primary;
  };

  const getTextColor = () => {
    if (variant === 'outline') return colors.primary;
    if (variant === 'secondary') return colors.textPrimary;
    return '#FFFFFF';
  };

  const handlePressIn = () => {
    if (disabled || loading) return;
    lightImpact();
    // Scale Down
    scaleAnim.value = withSpring(0.95, { stiffness: 300, damping: 20 });
  };

  const handlePressOut = () => {
    if (disabled || loading) return;
    // Scale Up to > 1.0, then it bounces back natively via the spring properties if pushed hard, 
    // or we can simulate a pop by scaling to 1.05 then back to 1.
    scaleAnim.value = withSpring(1.05, { stiffness: 400, damping: 10 }, () => {
       scaleAnim.value = withSpring(1, { stiffness: 300, damping: 15 });
    });
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scaleAnim.value }]
    };
  });

  return (
    <AnimatedPressable
      disabled={disabled || loading}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onPress}
      style={[
        styles.container,
        { 
          backgroundColor: getBackgroundColor(),
          borderColor: variant === 'outline' ? colors.primary : 'transparent',
          borderWidth: variant === 'outline' ? 2 : 0,
          opacity: disabled ? 0.6 : 1,
        },
        animatedStyle,
        style as any,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <Text style={[Typography.button, { color: getTextColor() }]}>
          {title}
        </Text>
      )}
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 50,
    borderRadius: Metrics.borderRadiusSmall,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.l,
    marginVertical: Spacing.s,
  },
});
