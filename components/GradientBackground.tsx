import React from 'react';
import { View } from 'react-native';
import { useAppTheme } from '../context/ThemeContext';

export const GradientBackground = ({ children }: { children: React.ReactNode }) => {
  const { colors } = useAppTheme();

  // Pure solid background — monochrome, no gradients
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {children}
    </View>
  );
};
