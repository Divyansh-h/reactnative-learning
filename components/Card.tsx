import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { useAppTheme } from '../context/ThemeContext';
import { Metrics, Shadows, Spacing } from '../theme/colors';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  padded?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, padded = true, style, ...props }) => {
  const { colors, isDark } = useAppTheme();

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.card },
        isDark ? Shadows.dark : Shadows.light,
        padded && styles.padded,
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: Metrics.borderRadius,
    marginVertical: Spacing.s,
    overflow: 'hidden',
  },
  padded: {
    padding: Spacing.m,
  },
});
