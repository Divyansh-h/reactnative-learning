import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GradientBackground } from '../components/GradientBackground';
import { Card } from '../components/Card';
import { SettingsRow } from '../components/SettingsRow';
import { Typography } from '../theme/typography';
import { useAppTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Spacing } from '../theme/colors';
import { signOut } from 'firebase/auth';
import { auth } from '../services/firebase';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useRouter } from 'expo-router';

export const SettingsScreen = () => {
  const { colors, isDark, toggleTheme } = useAppTheme();
  const { user } = useAuth();
  const router = useRouter();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleResetData = () => {
    Alert.alert(
      'Reset All Data',
      'This will clear your local session history and cached data. Firebase data will remain. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Reset', 
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.clear();
              Alert.alert('Done', 'Local data has been reset.');
            } catch (e) {
              Alert.alert('Error', 'Could not reset data.');
            }
          }
        }
      ]
    );
  };

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Sign Out', 
          style: 'destructive', 
          onPress: async () => {
            try {
              await signOut(auth);
              router.replace('/(auth)/login');
            } catch (error: any) {
              Alert.alert('Sign Out Failed', error.message);
            }
          } 
        }
      ]
    );
  };

  const userName = user?.email ? user.email.split('@')[0] : 'User';
  const initial = userName.charAt(0).toUpperCase();

  return (
    <GradientBackground>
      <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* Header */}
          <Animated.View entering={FadeInDown.delay(100).duration(500).springify()} style={styles.header}>
            <Text style={[Typography.h1, { color: isDark ? '#FFF' : '#1A1A2E' }]}>Settings</Text>
          </Animated.View>

          {/* Profile Card */}
          <Animated.View entering={FadeInDown.delay(150).duration(500).springify()}>
            <Card style={styles.profileCard}>
              <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
                <Text style={{ color: '#FFF', fontSize: 28, fontWeight: '700' }}>{initial}</Text>
              </View>
              <View style={styles.profileInfo}>
                <Text style={[Typography.h3, { color: colors.textPrimary }]}>{userName}</Text>
                <Text style={[Typography.caption, { color: colors.textSecondary }]}>{user?.email}</Text>
              </View>
            </Card>
          </Animated.View>

          {/* Preferences */}
          <Animated.View entering={FadeInDown.delay(200).duration(500).springify()}>
            <Text style={[Typography.caption, styles.sectionTitle, { color: colors.textSecondary }]}>
              PREFERENCES
            </Text>
            <Card>
              <SettingsRow
                icon="moon-outline"
                label="Dark Mode"
                subtitle={isDark ? 'Currently using dark theme' : 'Currently using light theme'}
                trailing={
                  <Switch
                    value={isDark}
                    onValueChange={toggleTheme}
                    trackColor={{ false: colors.border, true: colors.primary + '80' }}
                    thumbColor={isDark ? colors.primary : '#f4f3f4'}
                  />
                }
              />
              <SettingsRow
                icon="notifications-outline"
                label="Notifications"
                subtitle="Daily reminders and alerts"
                trailing={
                  <Switch
                    value={notificationsEnabled}
                    onValueChange={setNotificationsEnabled}
                    trackColor={{ false: colors.border, true: colors.primary + '80' }}
                    thumbColor={notificationsEnabled ? colors.primary : '#f4f3f4'}
                  />
                }
              />
            </Card>
          </Animated.View>

          {/* Data & Storage */}
          <Animated.View entering={FadeInDown.delay(300).duration(500).springify()}>
            <Text style={[Typography.caption, styles.sectionTitle, { color: colors.textSecondary }]}>
              DATA & STORAGE
            </Text>
            <Card>
              <SettingsRow
                icon="cloud-outline"
                label="Cloud Sync"
                subtitle="Data syncs with Firebase automatically"
              />
              <SettingsRow
                icon="trash-outline"
                label="Reset Local Data"
                subtitle="Clear cached sessions and preferences"
                onPress={handleResetData}
                destructive
              />
            </Card>
          </Animated.View>

          {/* About */}
          <Animated.View entering={FadeInDown.delay(400).duration(500).springify()}>
            <Text style={[Typography.caption, styles.sectionTitle, { color: colors.textSecondary }]}>
              ABOUT
            </Text>
            <Card>
              <SettingsRow
                icon="information-circle-outline"
                label="App Version"
                subtitle="1.0.0"
              />
              <SettingsRow
                icon="code-slash-outline"
                label="Built With"
                subtitle="Expo, React Native, Firebase, Reanimated"
              />
            </Card>
          </Animated.View>

          {/* Sign Out */}
          <Animated.View entering={FadeInDown.delay(500).duration(500).springify()}>
            <Card>
              <SettingsRow
                icon="log-out-outline"
                label="Sign Out"
                subtitle={user?.email || ''}
                onPress={handleLogout}
                destructive
              />
            </Card>
          </Animated.View>

        </ScrollView>
      </SafeAreaView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    padding: Spacing.m,
    paddingTop: Spacing.m,
    paddingBottom: Spacing.xxl * 2,
  },
  header: {
    marginBottom: Spacing.l,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.l,
    marginBottom: Spacing.m,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.m,
  },
  profileInfo: {
    flex: 1,
  },
  sectionTitle: {
    marginBottom: Spacing.s,
    marginTop: Spacing.s,
    marginLeft: Spacing.xs,
    letterSpacing: 1,
    fontWeight: '600',
  },
});
