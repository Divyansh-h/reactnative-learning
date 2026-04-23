import React from 'react';
import { View } from 'react-native';
import { useAppTheme } from '../context/ThemeContext';
import { Skeleton, CardSkeleton } from '../components/Skeleton';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Index() {
  const { colors } = useAppTheme();
  
  // Shimmering Skeletons bridging the gap while Auth/Layout redirects occur
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background, padding: 20 }}>
      {/* Fake Header */}
      <Skeleton width="50%" height={32} index={0} style={{ marginTop: 20, marginBottom: 40 }} />
      
      {/* Fake Grid Layout Stagger */}
      <CardSkeleton index={1} style={{ marginBottom: 20 }} />
      
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
        <CardSkeleton isBento index={2} style={{ width: '48%' }} />
        <CardSkeleton isBento index={3} style={{ width: '48%' }} />
      </View>

      <CardSkeleton index={4} style={{ marginBottom: 20 }} />
      <CardSkeleton index={5} />
    </SafeAreaView>
  );
}
