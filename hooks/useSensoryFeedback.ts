import { useCallback } from 'react';
import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

export const useSensoryFeedback = () => {
  const triggerHaptic = useCallback(async (type: 'light' | 'medium' | 'heavy' | 'success' | 'warning' | 'error') => {
    // Haptics are only supported on native platforms
    if (Platform.OS === 'web') return;

    try {
      switch (type) {
        case 'light':
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          break;
        case 'medium':
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          break;
        case 'heavy':
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
          break;
        case 'success':
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          break;
        case 'warning':
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          break;
        case 'error':
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
          break;
      }
    } catch (e) {
      // Gracefully fail if haptics aren't available on the device
      console.warn('Haptics not available', e);
    }
  }, []);

  return {
    lightImpact: () => triggerHaptic('light'),
    mediumImpact: () => triggerHaptic('medium'),
    heavyImpact: () => triggerHaptic('heavy'),
    successImpact: () => triggerHaptic('success'),
    warningImpact: () => triggerHaptic('warning'),
    errorImpact: () => triggerHaptic('error'),
  };
};
