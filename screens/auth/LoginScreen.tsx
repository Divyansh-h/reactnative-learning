import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../services/firebase';
import { GradientBackground } from '../../components/GradientBackground';
import { Card } from '../../components/Card';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Typography } from '../../theme/typography';
import { useAppTheme } from '../../context/ThemeContext';
import { Spacing } from '../../theme/colors';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

export const LoginScreen = () => {
  const { colors } = useAppTheme();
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

  return (
    <GradientBackground>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
            <Animated.View entering={FadeInDown.duration(800).springify()}>
              <Text style={[Typography.h1, { color: '#FFF', textAlign: 'center', marginBottom: Spacing.xl }]}>
                LifeFlow
              </Text>
            </Animated.View>

            <Animated.View entering={FadeInUp.duration(1000).springify()}>
              <Card style={styles.card}>
                <Text style={[Typography.h2, { color: colors.textPrimary, marginBottom: Spacing.l }]}>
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
                  <Text style={[Typography.caption, { color: colors.primary }]}>Forgot Password?</Text>
                </TouchableOpacity>

                <Button title="Login" onPress={handleLogin} loading={loading} />
                
                <View style={styles.footer}>
                  <Text style={[Typography.body, { color: colors.textSecondary }]}>Don't have an account? </Text>
                  <TouchableOpacity onPress={() => router.push('/(auth)/signup')}>
                    <Text style={[Typography.button, { color: colors.primary }]}>Sign Up</Text>
                  </TouchableOpacity>
                </View>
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
  forgotProxy: {
    alignSelf: 'flex-end',
    marginBottom: Spacing.m,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: Spacing.l,
  },
});
