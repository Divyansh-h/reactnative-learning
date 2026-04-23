import React, { createContext, useContext } from 'react';
import { Tabs } from 'expo-router';
import { useSharedValue, SharedValue } from 'react-native-reanimated';
import { CustomTabBar } from '../../components/ui/CustomTabBar';
import { useAppTheme } from '../../context/ThemeContext';

export const ScrollContext = createContext<{ scrollVelocityY: SharedValue<number> } | null>(null);

export const useGlobalScroll = () => {
  return useContext(ScrollContext);
};

export default function AppLayout() {
  const { colors } = useAppTheme();
  
  const scrollVelocityY = useSharedValue(0);

  return (
    <ScrollContext.Provider value={{ scrollVelocityY }}>
      <Tabs
        tabBar={(props) => <CustomTabBar {...props} scrollVelocityY={scrollVelocityY} />}
        screenOptions={{
          headerShown: false,
        }}
      >
        <Tabs.Screen name="dashboard" options={{ title: 'Dashboard' }} />
        <Tabs.Screen name="habits" options={{ title: 'Habits' }} />
        <Tabs.Screen name="journal" options={{ title: 'Journal' }} />
        <Tabs.Screen name="expenses" options={{ title: 'Expenses' }} />
        <Tabs.Screen name="focus" options={{ title: 'Focus' }} />
        
        {/* Hide settings from the main tab bar, but keep it accessible */}
        <Tabs.Screen name="settings" options={{ href: null }} />
      </Tabs>
    </ScrollContext.Provider>
  );
}
