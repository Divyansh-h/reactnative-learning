import React, { useEffect, useState } from 'react';
import { View, TextInput, Text, StyleSheet, TextInputProps } from 'react-native';
import Animated, { useAnimatedStyle, withSpring, interpolate, Extrapolation, useSharedValue } from 'react-native-reanimated';
import { useAppTheme } from '../context/ThemeContext';
import { Spacing, Metrics } from '../theme/colors';
import { Typography } from '../theme/typography';
import { useSensoryFeedback } from '../hooks/useSensoryFeedback';

interface InputProps extends TextInputProps {
  label: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, style, value, defaultValue, ...props }) => {
  const { colors, isDark } = useAppTheme();
  const [isFocused, setIsFocused] = useState(false);
  const { lightImpact } = useSensoryFeedback();
  
  // Floating label core
  const isPopulated = (value !== undefined && value.length > 0) || (defaultValue !== undefined && defaultValue.length > 0);
  const floatAnim = useSharedValue(isFocused || isPopulated ? 1 : 0);

  useEffect(() => {
    floatAnim.value = withSpring(isFocused || isPopulated ? 1 : 0, { damping: 16, stiffness: 120 });
  }, [isFocused, isPopulated]);

  const labelStyle = useAnimatedStyle(() => {
    const translateY = interpolate(floatAnim.value, [0, 1], [0, -26], Extrapolation.CLAMP);
    const scale = interpolate(floatAnim.value, [0, 1], [1, 0.85], Extrapolation.CLAMP);
    
    return {
      transform: [
        { translateY },
        { scale }, 
        { translateX: interpolate(scale, [1, 0.85], [0, -10]) } // Keeps it left-aligned when scaled
      ],
      color: isFocused ? colors.primary : colors.textSecondary,
      textShadowColor: isFocused ? colors.primary + '60' : 'transparent',
      textShadowRadius: isFocused ? 8 : 0, // Glow effect
    };
  });

  return (
    <View style={styles.container}>
      <View style={[styles.inputWrapper, { backgroundColor: colors.background, borderColor: error ? colors.error : isFocused ? colors.primary : colors.border }]}>
        
        <Animated.Text 
          style={[styles.floatingLabel, labelStyle]}
          pointerEvents="none"
        >
          {label}
        </Animated.Text>
        
        <TextInput
          value={value}
          defaultValue={defaultValue}
          style={[
            styles.input,
            { color: colors.textPrimary },
            style,
          ]}
          onFocus={(e) => {
            setIsFocused(true);
            lightImpact();
            props.onFocus && props.onFocus(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            props.onBlur && props.onBlur(e);
          }}
          {...props}
          placeholderTextColor="transparent" // Placeholder is handled by floating label natively
        />
      </View>
      {error ? (
        <Text style={[Typography.caption, { color: colors.error, marginTop: Spacing.xs }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.l,
    marginTop: Spacing.s, // To accommodate float up
  },
  inputWrapper: {
    height: 52,
    borderWidth: 1,
    borderRadius: Metrics.borderRadiusSmall,
    justifyContent: 'center',
    paddingHorizontal: Spacing.m,
    position: 'relative',
  },
  input: {
    ...Typography.body,
    height: '100%',
    paddingTop: 8, // Push text down to give room to label
  },
  floatingLabel: {
    position: 'absolute',
    left: Spacing.m,
    ...Typography.caption, // Inherits font rules, scaling handles the rest
    fontSize: 14,
  }
});
