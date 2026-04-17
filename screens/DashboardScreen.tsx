import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { GradientBackground } from '../components/GradientBackground';
import { Spacing } from '../theme/colors';
import { Typography } from '../theme/typography';
import { useGreeting } from '../hooks/useGreeting';
import { 
  QuoteCard, 
  WeatherCard, 
  QuickStatGrid, 
  HabitProgressCard, 
  TasksPreviewCard 
} from '../components/DashboardWidgets';
import Animated, { FadeInDown } from 'react-native-reanimated';

export const DashboardScreen = () => {
  const { colors, isDark } = useAppTheme();
  const { user } = useAuth();
  const { greeting, currentDate } = useGreeting();

  const userName = user?.email ? user.email.split('@')[0] : 'Explorer';
  const displayGreeting = `${greeting}, ${userName.charAt(0).toUpperCase() + userName.slice(1)}`;

  return (
    <GradientBackground>
      <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <Animated.View entering={FadeInDown.delay(100).duration(600).springify()} style={styles.header}>
            <Text style={[Typography.body, { color: colors.textSecondary, marginBottom: 4 }]}>
              {currentDate}
            </Text>
            <Text style={[Typography.h1, { color: isDark ? '#FFF' : '#1A1A2E' }]}>
              {displayGreeting}
            </Text>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(200).duration(600).springify()}>
            <QuoteCard />
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(300).duration(600).springify()}>
            <WeatherCard />
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(400).duration(600).springify()}>
            <QuickStatGrid />
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(500).duration(600).springify()}>
            <HabitProgressCard />
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(600).duration(600).springify()}>
            <TasksPreviewCard />
          </Animated.View>
          
        </ScrollView>
      </SafeAreaView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    padding: Spacing.m,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxl * 2, // Give plenty of scrolling clearance
  },
  header: {
    marginBottom: Spacing.m,
  },
});
