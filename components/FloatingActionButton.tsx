import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { useAppTheme } from '../context/ThemeContext';
import { Metrics, Spacing } from '../theme/colors';
import { useSensoryFeedback } from '../hooks/useSensoryFeedback';

interface FloatingActionButtonProps {
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
}

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({ onPress, icon = 'add' }) => {
  const { colors } = useAppTheme();
  const { mediumImpact } = useSensoryFeedback();

  return (
    <Animated.View entering={FadeInUp.delay(300).springify()} style={styles.container}>
      <TouchableOpacity 
        style={[styles.fab, { backgroundColor: colors.primary }]}
        onPressIn={() => mediumImpact()}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <Ionicons name={icon} size={28} color="#FFFFFF" />
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: Spacing.xl,
    right: Spacing.xl,
    zIndex: 100,
  },
  fab: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  }
});
