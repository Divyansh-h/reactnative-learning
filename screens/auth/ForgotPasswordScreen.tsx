import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../../services/firebase';
import { GradientBackground } from '../../components/GradientBackground';
import { Card } from '../../components/Card';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Typography } from '../../theme/typography';
import { useAppTheme } from '../../context/ThemeContext';
import { Spacing } from '../../theme/colors';
import { useRouter } from 'expo-router';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

export const ForgotPasswordScreen = () => {
  const { colors } = useAppTheme();
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleReset = async () => {
    if (!email) {
      Alert.alert('Error', 'Please enter your email address');
      return;
    }
    
    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setSuccess(true);
    } catch (error: any) {
      Alert.alert('Reset Failed', error.message || 'Could not send reset email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <GradientBackground>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
            <Animated.View entering={FadeInUp.duration(600).springify()}>
              <Card style={styles.card}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                  <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
                </TouchableOpacity>

                <Text style={[Typography.h2, { color: colors.textPrimary, marginBottom: Spacing.xs }]}>
                  Reset Password
                </Text>
                <Text style={[Typography.body, { color: colors.textSecondary, marginBottom: Spacing.l }]}>
                  {success 
                    ? "We've sent a password reset link to your email." 
                    : "Enter the email associated with your account and we'll send an email with instructions to reset your password."}
                </Text>
                
                {!success ? (
                  <>
                    <Input
                      label="Email Address"
                      placeholder="you@example.com"
                      value={email}
                      onChangeText={setEmail}
                      keyboardType="email-address"
                      autoCapitalize="none"
                    />
                    <Button title="Send Instructions" onPress={handleReset} loading={loading} />
                  </>
                ) : (
                  <Button title="Back to Login" onPress={() => router.back()} />
                )}
              </Card>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: Spacing.m,
  },
  card: {
    padding: Spacing.l,
  },
  backButton: {
    marginBottom: Spacing.m,
    alignSelf: 'flex-start',
  },
});
