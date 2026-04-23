import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

// ─── MONOCHROME PALETTE ─────────────────────────────────
// Inspired by Linear, Notion, Apple Music dark mode
export const LightTheme = {
  background: '#FFFFFF',
  card: '#F5F5F5',
  textPrimary: '#000000',
  textSecondary: '#8E8E93',
  border: '#E5E5EA',
  primary: '#000000',
  error: '#FF3B30',
  success: '#34C759',
  glass: {
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
    borderColor: 'rgba(0, 0, 0, 0.06)',
    borderWidth: 1,
  }
};

export const DarkTheme = {
  background: '#000000',
  card: '#1C1C1E',
  textPrimary: '#FFFFFF',
  textSecondary: '#8E8E93',
  border: '#2C2C2E',
  primary: '#FFFFFF',
  error: '#FF453A',
  success: '#30D158',
  glass: {
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
  }
};

// Gradients removed — monochrome doesn't use them
export const Gradients = {
  primary: ['#000000', '#1C1C1E'] as const,
  secondary: ['#1C1C1E', '#2C2C2E'] as const,
  dark: ['#000000', '#0A0A0A'] as const,
};

export const Spacing = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
  xxl: 48,
};

export const Metrics = {
  screenWidth: width,
  screenHeight: height,
  borderRadius: 16,
  borderRadiusSmall: 10,
  borderRadiusLarge: 24,
};

export const Shadows = {
  light: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  dark: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
};
