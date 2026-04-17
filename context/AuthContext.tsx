import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { auth } from '../services/firebase';
import { storage } from '../utils/storage';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Attempt rapid local check initially (useful for immediate UI bypass)
    storage.getSecureItem('user_token').then((token) => {
      // We don't log in just by token, we wait for Firebase, 
      // but if there's no token we might fast-fail to login
      if (!token) setIsLoading(false);
    });

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        // Store explicit token flag
        try {
          const token = await firebaseUser.getIdToken();
          await storage.setSecureItem('user_token', token);
        } catch (e) {
          console.error('Failed to grab token', e);
        }
      } else {
        await storage.removeSecureItem('user_token');
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
