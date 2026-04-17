import { Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

// Shared Pastel Gradients
export const Gradients = {
  primary: ['#AEC9FF', '#FFB1E1'] as const, // Soft blue to pastel pink
  secondary: ['#C2FFD8', '#465EFB'] as const, // Mint to deeper purple/blue
  dark: ['#1A1A2E', '#16213E'] as const,
};

export const LightTheme = {
  background: '#F9FAFB',
  card: '#FFFFFF',
  textPrimary: '#111827',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  primary: '#8A4FFF', // Soft purple
  error: '#EF4444',
  success: '#10B981',
};

export const DarkTheme = {
  background: '#121212',
  card: '#1E1E1E',
  textPrimary: '#F9FAFB',
  textSecondary: '#9CA3AF',
  border: '#374151',
  primary: '#A78BFA', // Lighter purple for dark mode
  error: '#F87171',
  success: '#34D399',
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
  borderRadiusSmall: 8,
  borderRadiusLarge: 24,
};

export const Shadows = {
  light: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  dark: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
};
