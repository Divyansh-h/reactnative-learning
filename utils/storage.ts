import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

export const storage = {
  // Non-sensitive data wrapper
  setItem: async (key: string, value: string) => {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (e) {
      console.error('AsyncStorage setItem error', e);
    }
  },
  getItem: async (key: string) => {
    try {
      return await AsyncStorage.getItem(key);
    } catch (e) {
      console.error('AsyncStorage getItem error', e);
      return null;
    }
  },
  removeItem: async (key: string) => {
    try {
      await AsyncStorage.removeItem(key);
    } catch (e) {
      console.error('AsyncStorage removeItem error', e);
    }
  },

  // Sensitive data wrapper (tokens, passwords)
  setSecureItem: async (key: string, value: string) => {
    if (Platform.OS === 'web') {
      await AsyncStorage.setItem(key, value); // Fallback for web
      return;
    }
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (e) {
      console.error('SecureStore setItem error', e);
    }
  },
  getSecureItem: async (key: string) => {
    if (Platform.OS === 'web') {
      return await AsyncStorage.getItem(key); // Fallback for web
    }
    try {
      return await SecureStore.getItemAsync(key);
    } catch (e) {
      console.error('SecureStore getItem error', e);
      return null;
    }
  },
  removeSecureItem: async (key: string) => {
    if (Platform.OS === 'web') {
      await AsyncStorage.removeItem(key); // Fallback for web
      return;
    }
    try {
      await SecureStore.deleteItemAsync(key);
    } catch (e) {
      console.error('SecureStore deleteItem error', e);
    }
  },
};
