import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { useAppTheme } from '../../context/ThemeContext';
import { Typography } from '../../theme/typography';
import { Spacing, Metrics } from '../../theme/colors';
import { Input } from '../Input';
import { ExpenseCategory } from '../../hooks/useExpensesData';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

interface AddExpenseModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (amount: number, category: ExpenseCategory, note: string) => void;
}

export const AddExpenseModal: React.FC<AddExpenseModalProps> = ({ visible, onClose, onAdd }) => {
  const { colors } = useAppTheme();
  
  const [amountStr, setAmountStr] = useState('');
  const [note, setNote] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('Food');

  const categories: ExpenseCategory[] = ['Food', 'Travel', 'Coffee', 'Shopping', 'General'];

  const handleCreate = () => {
    // Rigid Float Validation
    const parsedAmount = parseFloat(amountStr);
    
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid numeric spending amount.');
      return;
    }

    onAdd(parsedAmount, category, note.trim());
    
    // Reset Form
    setAmountStr('');
    setNote('');
    setCategory('Food');
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.modalOverlay}
      >
        <TouchableOpacity style={StyleSheet.absoluteFill} onPress={onClose} activeOpacity={1} />
        
        <Animated.View entering={FadeInDown.duration(400).springify()} style={[styles.modalContent, { backgroundColor: colors.background }]}>
          <View style={styles.header}>
            <Text style={[Typography.h2, { color: colors.textPrimary }]}>Record Expense</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <Input
            label="Amount ($)"
            placeholder="0.00"
            value={amountStr}
            onChangeText={setAmountStr}
            keyboardType="decimal-pad"
            autoFocus
          />

          <Input
            label="Note (Optional)"
            placeholder="e.g., Lunch with client"
            value={note}
            onChangeText={setNote}
          />

          <Text style={[Typography.caption, { color: colors.textSecondary, marginBottom: Spacing.xs }]}>Category</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryContainer}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                onPress={() => setCategory(cat)}
                style={[
                  styles.categoryPill,
                  { 
                    backgroundColor: category === cat ? colors.primary : colors.card,
                    borderColor: category === cat ? colors.primary : colors.border
                  }
                ]}
              >
                <Text style={[Typography.body, { color: category === cat ? '#FFF' : colors.textPrimary }]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <TouchableOpacity 
            style={[styles.createBtn, { backgroundColor: colors.primary, opacity: amountStr.trim() ? 1 : 0.5 }]}
            onPress={handleCreate}
            disabled={!amountStr.trim()}
          >
            <Text style={[Typography.button, { color: '#FFF' }]}>Save Expense</Text>
          </TouchableOpacity>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: Metrics.borderRadiusLarge,
    borderTopRightRadius: Metrics.borderRadiusLarge,
    padding: Spacing.l,
    paddingBottom: Spacing.xxl * 1.5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.l,
  },
  categoryContainer: {
    flexDirection: 'row',
    marginBottom: Spacing.xl,
  },
  categoryPill: {
    paddingHorizontal: Spacing.m,
    paddingVertical: Spacing.s,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: Spacing.s,
  },
  createBtn: {
    height: 50,
    borderRadius: Metrics.borderRadiusSmall,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
