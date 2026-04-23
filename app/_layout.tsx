import { Slot, useRouter, useSegments } from 'expo-router';
import { ThemeProvider, useAppTheme } from '../context/ThemeContext';
import { ToastProvider } from '../context/ToastContext';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { TimerProvider } from '../context/TimerContext';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useEffect } from 'react';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { AnimatedSplash } from '../components/AnimatedSplash';

// Prevent native splash from auto-hiding until we manually dispatch
SplashScreen.preventAutoHideAsync();

const InitialLayout = () => {
  const { user, isLoading } = useAuth();
  const { isDark } = useAppTheme();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    // Hide the native splash screen as soon as the JS tree initializes
    // This allows our AnimatedSplash to take the stage or immediately pass through
    SplashScreen.hideAsync();

    if (isLoading) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inAppGroup = segments[0] === '(app)';

    if (!user && !inAuthGroup) {
      // Not logged in → send to login
      router.replace('/(auth)/login');
    } else if (user && inAuthGroup) {
      // Logged in but on login page → send to dashboard
      router.replace('/(app)/dashboard');
    } else if (user && !inAppGroup) {
      // Logged in but stuck at root index → send to dashboard
      router.replace('/(app)/dashboard');
    }
  }, [user, isLoading, segments]);

  if (isLoading) {
    return <AnimatedSplash />;
  }

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Slot />
    </>
  );
};

export default function RootLayout() {
  return (
    <ErrorBoundary>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <ThemeProvider>
            <ToastProvider>
              <AuthProvider>
                <TimerProvider>
                  <InitialLayout />
                </TimerProvider>
              </AuthProvider>
            </ToastProvider>
          </ThemeProvider>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </ErrorBoundary>
  );
}

