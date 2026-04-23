import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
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
import { CardSkeleton } from '../components/Skeleton';
import Animated, { FadeInDown } from 'react-native-reanimated';

export const ExpensesScreen = () => {
  const { colors, isDark } = useAppTheme();
  const { expenses, loading, addExpense, deleteExpense, todayTotal, weeklyTotal } = useExpensesData();
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <GradientBackground>
      <SafeAreaView style={{ flex: 1 }} edges={['top', 'left', 'right']}>
        
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Header Title */}
          <Text style={[Typography.h1, { color: isDark ? '#FFF' : '#1A1A2E', marginBottom: Spacing.m }]}>
            Expenses
          </Text>

          {/* Today's Total - Prominent Bento Tile */}
          <Animated.View entering={FadeInDown.delay(100).duration(600).springify()}>
            <View style={[styles.totalBento, colors.glass as any]}>
              <View style={styles.totalHeaderRow}>
                <Text style={[Typography.caption, { color: colors.textSecondary }]}>Today's Total</Text>
                <Ionicons name="card-outline" size={20} color={colors.textSecondary} />
              </View>
              
              <Text style={[Typography.h1, { color: isDark ? '#FFF' : '#1A1A2E', fontSize: 56, lineHeight: 64, marginTop: Spacing.s }]}>
                ₹{todayTotal.toFixed(2)}
              </Text>
              
              {/* Inner Shadow Simulation Overlay */}
              <View style={styles.innerShadowOverlay} />
            </View>
          </Animated.View>

          {/* Weekly Summary - Half Bento Tile */}
          <Animated.View entering={FadeInDown.delay(200).duration(600).springify()} style={{ flexDirection: 'row', marginTop: Spacing.m }}>
             <View style={[styles.weeklyBento, colors.glass as any]}>
                <Text style={[Typography.caption, { color: colors.textSecondary }]}>This Week</Text>
                <Text style={[Typography.h2, { color: colors.primary, marginTop: 4 }]}>₹{weeklyTotal.toFixed(2)}</Text>
             </View>
             {/* Empty spacer bento to demonstrate grid layout */}
             <View style={[styles.weeklyBento, colors.glass as any, { marginLeft: Spacing.m, justifyContent: 'center', alignItems: 'center' }]}>
                <Ionicons name="analytics" size={28} color={colors.textSecondary} style={{ opacity: 0.5 }} />
             </View>
          </Animated.View>

          {/* Bento Box Layout for Transactions */}
          <Text style={[Typography.h3, { color: colors.textPrimary, marginBottom: Spacing.m, marginTop: Spacing.xl }]}>
            Recent Transactions
          </Text>

          {loading ? (
            <View style={styles.bentoGrid}>
               <View style={{ width: '100%', marginBottom: Spacing.m }}>
                 <CardSkeleton isBento index={0} />
               </View>
               <View style={{ width: '48%', marginBottom: Spacing.m }}>
                 <CardSkeleton isBento index={1} />
               </View>
               <View style={{ width: '48%', marginBottom: Spacing.m }}>
                 <CardSkeleton isBento index={2} />
               </View>
            </View>
          ) : expenses.length === 0 ? (
            <View style={styles.emptyState}>
               <Ionicons name="receipt-outline" size={64} color={colors.border} />
               <Text style={[Typography.body, { color: colors.textSecondary, marginTop: Spacing.m, textAlign: 'center' }]}>
                 No spending recorded. {"\n"} Tap + to add an expense.
               </Text>
            </View>
          ) : (
            <View style={styles.bentoGrid}>
              {expenses.map((item, index) => {
                // Alternating bento logic: full width, half width, half width
                const isFullWidth = index % 3 === 0;
                return (
                  <View key={item.id} style={{ width: isFullWidth ? '100%' : '48%', marginBottom: Spacing.m }}>
                     <TransactionCard entry={item} index={index} onDelete={deleteExpense} />
                  </View>
                );
              })}
            </View>
          )}

        </ScrollView>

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
  scrollContent: {
    padding: Spacing.m,
    paddingTop: Spacing.m,
    paddingBottom: Spacing.xxl * 3,
  },
  totalBento: {
    padding: Spacing.xl,
    borderRadius: 32,
    position: 'relative',
    overflow: 'hidden',
  },
  totalHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  innerShadowOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.1)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15, // Creates a darkening effect top-down when properly masked
  },
  weeklyBento: {
    flex: 1,
    padding: Spacing.m,
    borderRadius: 24,
  },
  bentoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  centerFlex: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.xl,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.xxl,
  }
});
