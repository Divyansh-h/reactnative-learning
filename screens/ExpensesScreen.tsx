import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { GradientBackground } from '../components/GradientBackground';
import { Typography } from '../theme/typography';
import { useAppTheme } from '../context/ThemeContext';
import { Spacing, Metrics } from '../theme/colors';
import { useExpensesData } from '../hooks/useExpensesData';
import { TransactionCard } from '../components/expenses/TransactionCard';
import { AddExpenseModal } from '../components/expenses/AddExpenseModal';
import { FloatingActionButton } from '../components/FloatingActionButton';

export const ExpensesScreen = () => {
  const { colors, isDark } = useAppTheme();
  const { expenses, loading, addExpense, deleteExpense, todayTotal, weeklyTotal } = useExpensesData();
  const [modalVisible, setModalVisible] = useState(false);

  const renderItem = ({ item, index }: any) => (
    <TransactionCard entry={item} index={index} onDelete={deleteExpense} />
  );

  return (
    <GradientBackground>
      <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
        
        {/* Header Aggregations */}
        <View style={styles.header}>
          <Text style={[Typography.h1, { color: isDark ? '#FFF' : '#1A1A2E', marginBottom: Spacing.m }]}>
            Expenses
          </Text>
          
          <View style={styles.metricsRow}>
            <LinearGradient
              colors={['#8B5CF6', '#6D28D9']}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
              style={styles.metricCard}
            >
              <Text style={[Typography.caption, { color: 'rgba(255,255,255,0.8)' }]}>Today</Text>
              <Text style={[Typography.h2, { color: '#FFF' }]}>${todayTotal.toFixed(2)}</Text>
            </LinearGradient>

            <View style={{ width: Spacing.m }} />

            <LinearGradient
               colors={['#10B981', '#059669']}
               start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
               style={styles.metricCard}
            >
              <Text style={[Typography.caption, { color: 'rgba(255,255,255,0.8)' }]}>This Week</Text>
              <Text style={[Typography.h2, { color: '#FFF' }]}>${weeklyTotal.toFixed(2)}</Text>
            </LinearGradient>
          </View>
        </View>

        {/* Transactions List */}
        {loading ? (
          <View style={styles.centerFlex}>
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        ) : (
          <FlatList
            data={expenses}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              <Text style={[Typography.h3, { color: colors.textPrimary, marginBottom: Spacing.m, marginTop: Spacing.m }]}>
                Recent Transactions
              </Text>
            }
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Ionicons name="receipt-outline" size={64} color={colors.border} />
                <Text style={[Typography.body, { color: colors.textSecondary, marginTop: Spacing.m, textAlign: 'center' }]}>
                  No spending recorded. {"\n"} Tap + to add an expense.
                </Text>
              </View>
            }
          />
        )}

        <FloatingActionButton onPress={() => setModalVisible(true)} icon="cash-outline" />

        <AddExpenseModal 
          visible={modalVisible} 
          onClose={() => setModalVisible(false)} 
          onAdd={addExpense} 
        />

      </SafeAreaView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: Spacing.m,
    paddingTop: Spacing.m,
    marginBottom: Spacing.s,
  },
  metricsRow: {
    flexDirection: 'row',
  },
  metricCard: {
    flex: 1,
    padding: Spacing.l,
    borderRadius: Metrics.borderRadius,
    justifyContent: 'center',
  },
  listContent: {
    paddingHorizontal: Spacing.m,
    paddingBottom: Spacing.xxl * 3, // Scroll clearance for FAB
  },
  centerFlex: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.xxl,
  }
});
