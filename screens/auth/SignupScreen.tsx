import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../../services/firebase';
import { Input } from '../../components/Input';
import { Typography } from '../../theme/typography';
import { useAppTheme } from '../../context/ThemeContext';
import { Spacing } from '../../theme/colors';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp } from 'react-native-reanimated';

export const SignupScreen = () => {
  const { colors } = useAppTheme();
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter all required fields.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }
    
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password);
    } catch (error: any) {
      Alert.alert('Signup Failed', error.message || 'Could not create account');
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
            <Animated.View entering={FadeInUp.duration(600).springify()}>
              <View style={styles.formContainer}>
                <Text style={[Typography.h2, { color: colors.textPrimary, marginBottom: Spacing.xs }]}>
                  Create Account
                </Text>
                <Text style={[Typography.body, { color: colors.textSecondary, marginBottom: Spacing.xl }]}>
                  Join LifeFlow to map out your journey.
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

                <Input
                  label="Confirm Password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry
                />

                <TouchableOpacity 
                   onPress={handleSignup}
                   disabled={loading}
                   style={[styles.signupBtn, { backgroundColor: colors.textPrimary }]}
                >
                   <Text style={[Typography.button, { color: colors.background }]}>
                     {loading ? 'Creating account...' : 'Sign up'}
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
                  <Text style={[Typography.body, { color: colors.textSecondary }]}>Already have an account? </Text>
                  <TouchableOpacity onPress={() => router.back()}>
                    <Text style={[Typography.button, { color: colors.textPrimary }]}>Log in</Text>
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
  signupBtn: {
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.m,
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
  },
});
