import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import Animated, { FadeIn, ZoomIn, FadeOut } from 'react-native-reanimated';
import { GradientBackground } from './GradientBackground';
import { useAppTheme } from '../context/ThemeContext';
import { Typography } from '../theme/typography';
import { Spacing } from '../theme/colors';

interface AnimatedSplashProps {
  onFinish?: () => void;
}

export const AnimatedSplash: React.FC<AnimatedSplashProps> = ({ onFinish }) => {
  const { colors } = useAppTheme();

  // If we ever want to artificially enforce a minimum display time to ensure the user
  // actually sees the animation, we could use a timeout hooked to `onFinish`.
  // Otherwise, the parent typically unmounts this as soon as data loads natively.

  return (
    <Animated.View exiting={FadeOut.duration(500)} style={StyleSheet.absoluteFillObject}>
      <GradientBackground style={styles.container}>
        <Animated.View entering={ZoomIn.duration(800).springify().damping(12)} style={styles.content}>
          <Text style={[Typography.h1, { color: '#FFFFFF', marginBottom: Spacing.m }]}>
            LifeFlow
          </Text>
          <ActivityIndicator size="large" color="#FFFFFF" />
        </Animated.View>
      </GradientBackground>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
});
