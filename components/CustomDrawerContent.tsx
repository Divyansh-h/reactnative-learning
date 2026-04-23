import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { DrawerContentScrollView, DrawerContentComponentProps } from '@react-navigation/drawer';
import { useAuth } from '../context/AuthContext';
import { useAppTheme } from '../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { Typography } from '../theme/typography';
import { Metrics, Spacing } from '../theme/colors';
import { signOut } from 'firebase/auth';
import { auth } from '../services/firebase';
import Animated, { FadeInLeft } from 'react-native-reanimated';
import { useRouter } from 'expo-router';

export const CustomDrawerContent = (props: DrawerContentComponentProps) => {
  const { colors, isDark } = useAppTheme();
  const { user } = useAuth();
  const router = useRouter();
  const { state, navigation } = props;

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace('/(auth)/login');
    } catch (error: any) {
      Alert.alert('Sign Out Failed', error.message);
    }
  };

  const menuItems = [
    { label: 'Dashboard', route: 'dashboard', icon: 'home-outline' },
    { label: 'Habits', route: 'habits', icon: 'checkbox-outline' },
    { label: 'Journal', route: 'journal', icon: 'book-outline' },
    { label: 'Expenses', route: 'expenses', icon: 'wallet-outline' },
    { label: 'Focus Timer', route: 'focus', icon: 'timer-outline' },
    { label: 'Settings', route: 'settings', icon: 'settings-outline' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.card }]}>
      <DrawerContentScrollView {...props} contentContainerStyle={{ paddingTop: 0 }}>
        {/* Profile Section */}
        <Animated.View entering={FadeInLeft.duration(600).springify()} style={[styles.profileHeader, { borderBottomColor: colors.border }]}>
          <View style={[styles.avatarPlaceholder, { backgroundColor: colors.primary }]}>
            <Text style={[Typography.h2, { color: '#FFF' }]}>
              {user?.email?.charAt(0).toUpperCase() || 'U'}
            </Text>
          </View>
          <Text style={[Typography.body, { color: colors.textPrimary, marginTop: Spacing.s }]} numberOfLines={1}>
            {user?.email}
          </Text>
          <Text style={[Typography.caption, { color: colors.textSecondary }]}>
            Pro Member
          </Text>
        </Animated.View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => {
            const isFocused = state.routeNames[state.index] === item.route;
            const itemColor = isFocused ? colors.primary : colors.textPrimary;
            
            return (
              <Animated.View key={item.route} entering={FadeInLeft.delay(100 * index).duration(400)}>
                <TouchableOpacity
                  style={[
                    styles.menuItem,
                    isFocused && { backgroundColor: isDark ? '#2A2A3E' : '#E0E7FF' },
                  ]}
                  onPress={() => navigation.navigate(item.route)}
                >
                  <Ionicons name={item.icon as any} size={24} color={itemColor} style={styles.menuIcon} />
                  <Text style={[Typography.body, { color: itemColor, fontWeight: isFocused ? '600' : '400' }]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              </Animated.View>
            );
          })}
        </View>
      </DrawerContentScrollView>

      {/* Footer / Logout */}
      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={24} color={colors.error} style={styles.menuIcon} />
          <Text style={[Typography.body, { color: colors.error }]}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileHeader: {
    padding: Spacing.l,
    paddingTop: Spacing.xxl + Spacing.m,
    borderBottomWidth: 1,
    alignItems: 'center',
  },
  avatarPlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.s,
  },
  menuContainer: {
    paddingTop: Spacing.m,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.m,
    marginHorizontal: Spacing.s,
    borderRadius: Metrics.borderRadiusSmall,
    marginBottom: Spacing.xs,
  },
  menuIcon: {
    marginRight: Spacing.m,
  },
  footer: {
    padding: Spacing.m,
    paddingBottom: Spacing.xl,
    borderTopWidth: 1,
  },
});
