import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useAppTheme } from '../context/ThemeContext';

export default function Index() {
  const { colors } = useAppTheme();
  
  // Renders a loading spin while _layout.tsx handles the actual navigation redirect
  return (
    <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );
}
