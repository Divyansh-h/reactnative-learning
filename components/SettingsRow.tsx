import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../context/ThemeContext';
import { Typography } from '../theme/typography';
import { Spacing, Metrics } from '../theme/colors';

interface SettingsRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  label: string;
  subtitle?: string;
  onPress?: () => void;
  trailing?: React.ReactNode;
  destructive?: boolean;
}

export const SettingsRow: React.FC<SettingsRowProps> = ({
  icon,
  iconColor,
  label,
  subtitle,
  onPress,
  trailing,
  destructive = false,
}) => {
  const { colors } = useAppTheme();
  const textColor = destructive ? colors.error : colors.textPrimary;
  const resolvedIconColor = iconColor || (destructive ? colors.error : colors.primary);

  const content = (
    <View style={[styles.row, { borderBottomColor: colors.border }]}>
      <View style={[styles.iconCircle, { backgroundColor: resolvedIconColor + '18' }]}>
        <Ionicons name={icon} size={20} color={resolvedIconColor} />
      </View>
      <View style={styles.textGroup}>
        <Text style={[Typography.body, { color: textColor }]}>{label}</Text>
        {subtitle && (
          <Text style={[Typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>{subtitle}</Text>
        )}
      </View>
      {trailing || (
        onPress && <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
      )}
    </View>
  );

  if (onPress) {
    return <TouchableOpacity onPress={onPress} activeOpacity={0.6}>{content}</TouchableOpacity>;
  }
  return content;
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.m,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.m,
  },
  textGroup: {
    flex: 1,
  },
});
