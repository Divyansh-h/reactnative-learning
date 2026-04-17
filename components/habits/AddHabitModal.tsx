import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useAppTheme } from '../../context/ThemeContext';
import { Typography } from '../../theme/typography';
import { Spacing, Metrics, Gradients } from '../../theme/colors';
import { Input } from '../Input';
import { Button } from '../Button';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

interface AddHabitModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (title: string, category: string) => void;
}

export const AddHabitModal: React.FC<AddHabitModalProps> = ({ visible, onClose, onAdd }) => {
  const { colors, isDark } = useAppTheme();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('General');

  // Pre-defined categories for easy selection
  const categories = ['Gym', 'Reading', 'Meditation', 'Water', 'General'];

  const handleCreate = () => {
    if (!title.trim()) return;
    onAdd(title.trim(), category);
    setTitle('');
    setCategory('General');
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.modalOverlay}
      >
        <TouchableOpacity style={StyleSheet.absoluteFill} onPress={onClose} activeOpacity={1} />
        
        <Animated.View entering={FadeInDown.duration(400).springify()} style={[styles.modalContent, { backgroundColor: colors.background }]}>
          <View style={styles.header}>
            <Text style={[Typography.h2, { color: colors.textPrimary }]}>New Habit</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <Input
            label="Habit Name"
            placeholder="e.g., Read 10 Pages"
            value={title}
            onChangeText={setTitle}
            autoFocus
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

          {/* Import path workaround for Button component since it sits at `../Button` */}
          <TouchableOpacity 
            style={[styles.createBtn, { backgroundColor: colors.primary, opacity: title.trim() ? 1 : 0.5 }]}
            onPress={handleCreate}
            disabled={!title.trim()}
          >
            <Text style={[Typography.button, { color: '#FFF' }]}>Create Habit</Text>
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
