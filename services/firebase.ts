import { initializeApp, getApps } from 'firebase/app';
import { getAuth, initializeAuth, browserLocalPersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// Placeholder config - User should replace with their environment variables
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || 'place_holder',
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || 'place_holder',
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || 'place_holder',
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || 'place_holder',
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || 'place_holder',
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || 'place_holder',
};

// Initialize Firebase safely (prevents HMR 'app/duplicate-app' crashes)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Handle Auth Initialization cross-platform safely
let auth: any;
try {
  if (Platform.OS === 'web') {
    auth = getAuth(app);
  } else {
    // On native, try to use getReactNativePersistence if available
    let persistence: any;
    try {
      const rnAuth = require('firebase/auth');
      if (rnAuth.getReactNativePersistence) {
        persistence = rnAuth.getReactNativePersistence(AsyncStorage);
      }
    } catch (_) {
      // Persistence helper not available, proceed without
    }

    try {
      auth = persistence
        ? initializeAuth(app, { persistence })
        : initializeAuth(app);
    } catch (error: any) {
      if (error.code === 'auth/already-initialized') {
        auth = getAuth(app);
      } else {
        throw error;
      }
    }
  }
} catch (e) {
  // Final fallback — always have an auth instance
  auth = getAuth(app);
}

export { auth };
export const db = getFirestore(app);

// Enable data syncing across all hooks
export const isFirebaseActive = true;

export default app;
