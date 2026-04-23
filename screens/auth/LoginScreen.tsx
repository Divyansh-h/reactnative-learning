import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../../services/firebase';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Typography } from '../../theme/typography';
import { useAppTheme } from '../../context/ThemeContext';
import { Spacing } from '../../theme/colors';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

export const LoginScreen = () => {
  const { colors, isDark } = useAppTheme();
  const router = useRouter();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }
    
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (error: any) {
      Alert.alert('Login Failed', error.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    if (Platform.OS === 'web') {
      try {
        const provider = new GoogleAuthProvider();
        await signInWithPopup(auth, provider);
      } catch (error: any) {
        Alert.alert('Google Auth Failed', error.message);
      }
    } else {
      Alert.alert('Notice', 'Google Sign-In requires an OAuth Client ID configured for Native devices. Please test this on Web, or use Email/Password.');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
            <Animated.View entering={FadeInDown.duration(800).springify()}>
              <Text style={[Typography.h1, { color: colors.textPrimary, textAlign: 'center', marginBottom: Spacing.xl * 2 }]}>
                LifeFlow.
              </Text>
            </Animated.View>

            <Animated.View entering={FadeInUp.duration(1000).springify()}>
              <View style={styles.formContainer}>
                <Text style={[Typography.h2, { color: colors.textPrimary, marginBottom: Spacing.xl }]}>
                  Welcome Back
                </Text>
                
                <Input
                  label="Email Address"
                  placeholder="you@example.com"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
                
                <Input
                  label="Password"
                  placeholder="••••••••"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />
                
                <TouchableOpacity onPress={() => router.push('/(auth)/forgot-password')} style={styles.forgotProxy}>
                  <Text style={[Typography.caption, { color: colors.textSecondary }]}>Forgot password?</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                   onPress={handleLogin}
                   disabled={loading}
                   style={[styles.loginBtn, { backgroundColor: colors.textPrimary }]}
                >
                   <Text style={[Typography.button, { color: colors.background }]}>
                     {loading ? 'Logging in...' : 'Log in'}
                   </Text>
                </TouchableOpacity>

                <View style={styles.dividerContainer}>
                  <View style={[styles.divider, { backgroundColor: colors.border }]} />
                  <Text style={[styles.dividerText, { color: colors.textSecondary }]}>OR</Text>
                  <View style={[styles.divider, { backgroundColor: colors.border }]} />
                </View>

                <TouchableOpacity 
                   onPress={handleGoogleAuth}
                   style={[styles.googleBtn, { borderColor: colors.border }]}
                >
                   <Ionicons name="logo-google" size={20} color={colors.textPrimary} style={{ marginRight: 12 }} />
                   <Text style={[Typography.button, { color: colors.textPrimary }]}>Continue with Google</Text>
                </TouchableOpacity>
                
                <View style={styles.footer}>
                  <Text style={[Typography.body, { color: colors.textSecondary }]}>Don't have an account? </Text>
                  <TouchableOpacity onPress={() => router.push('/(auth)/signup')}>
                    <Text style={[Typography.button, { color: colors.textPrimary }]}>Sign Up</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: Spacing.l,
  },
  formContainer: {
    paddingTop: Spacing.m,
  },
  forgotProxy: {
    alignSelf: 'flex-end',
    marginBottom: Spacing.xl,
    marginTop: -Spacing.xs,
  },
  loginBtn: {
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  divider: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    marginHorizontal: Spacing.m,
    fontSize: 12,
    fontWeight: '600',
  },
  googleBtn: {
    height: 52,
    borderRadius: 26,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    marginBottom: Spacing.xl,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: Spacing.m,
  },
});
