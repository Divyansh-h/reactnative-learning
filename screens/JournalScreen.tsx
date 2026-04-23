import React from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GradientBackground } from '../components/GradientBackground';
import { Typography } from '../theme/typography';
import { useAppTheme } from '../context/ThemeContext';
import { Spacing } from '../theme/colors';
import { useJournalData } from '../hooks/useJournalData';
import { JournalComposer } from '../components/journal/JournalComposer';
import { TimelineCard } from '../components/journal/TimelineCard';
import { CardSkeleton } from '../components/Skeleton';
import { Ionicons } from '@expo/vector-icons';

export const JournalScreen = () => {
  const { colors, isDark } = useAppTheme();
  const { entries, loading, addEntry, deleteEntry } = useJournalData();

  const renderItem = ({ item, index }: any) => (
    <TimelineCard entry={item} index={index} onDelete={deleteEntry} />
  );

  return (
    <GradientBackground>
      <SafeAreaView style={{ flex: 1 }} edges={['top', 'left', 'right']}>
        
        <View style={styles.header}>
          <Text style={[Typography.h1, { color: isDark ? '#FFF' : '#1A1A2E' }]}>Reflections</Text>
          <Text style={[Typography.body, { color: colors.textSecondary }]}>Capture your daily thoughts.</Text>
        </View>

        {loading ? (
          <View style={styles.listContent}>
            <JournalComposer onSave={() => {}} />
            <View style={{ marginTop: Spacing.m }}>
              <CardSkeleton index={0} />
              <CardSkeleton index={1} />
              <CardSkeleton index={2} />
            </View>
          </View>
        ) : (
          <FlatList
            data={entries}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              <JournalComposer onSave={addEntry} />
            }
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Ionicons name="book-outline" size={64} color={colors.border} />
                <Text style={[Typography.body, { color: colors.textSecondary, marginTop: Spacing.m, textAlign: 'center' }]}>
                  Your journal is empty. {"\n"} Write your first reflection above!
                </Text>
              </View>
            }
          />
        )}
      </SafeAreaView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: Spacing.m,
    paddingTop: Spacing.m,
    marginBottom: Spacing.m,
  },
  listContent: {
    paddingHorizontal: Spacing.m,
    paddingBottom: Spacing.xxl * 2,
  },
  centerFlex: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.xxl * 1.5,
  }
});
