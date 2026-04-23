import React, { useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Dimensions, Text } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
  SharedValue
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../../context/ThemeContext';
import { useSensoryFeedback } from '../../hooks/useSensoryFeedback';

const { width } = Dimensions.get('window');

const TAB_ICONS: Record<string, { active: string; inactive: string; label: string }> = {
  dashboard: { active: 'grid', inactive: 'grid-outline', label: 'Home' },
  habits: { active: 'checkmark-circle', inactive: 'checkmark-circle-outline', label: 'Habits' },
  journal: { active: 'book', inactive: 'book-outline', label: 'Journal' },
  expenses: { active: 'card', inactive: 'card-outline', label: 'Wallet' },
  focus: { active: 'timer', inactive: 'timer-outline', label: 'Focus' },
};

export const CustomTabBar = ({ state, descriptors, navigation, scrollVelocityY }: { state: any, descriptors: any, navigation: any, scrollVelocityY?: SharedValue<number> }) => {
  const { colors, isDark } = useAppTheme();
  const { lightImpact } = useSensoryFeedback();

  const visibleRoutes = state.routes.filter((route: any) => {
    const { options } = descriptors[route.key];
    return options.href !== null;
  });

  const activeRoute = state.routes[state.index];
  const activeIndex = visibleRoutes.findIndex((r: any) => r.key === activeRoute.key);

  return (
    <View style={[styles.container, {
      backgroundColor: isDark ? 'rgba(0,0,0,0.92)' : 'rgba(255,255,255,0.95)',
      borderTopColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
    }]}>
      {visibleRoutes.map((route: any, index: number) => {
        const isFocused = activeIndex === index;
        const tab = TAB_ICONS[route.name] || TAB_ICONS.dashboard;

        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!isFocused && !event.defaultPrevented) {
            lightImpact();
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            style={styles.tabItem}
            activeOpacity={0.6}
          >
            <Ionicons
              name={(isFocused ? tab.active : tab.inactive) as any}
              size={22}
              color={isFocused ? colors.textPrimary : colors.textSecondary}
            />
            <Text style={[
              styles.label,
              { color: isFocused ? colors.textPrimary : colors.textSecondary }
            ]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingBottom: 28,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
    letterSpacing: 0.2,
  },
});
