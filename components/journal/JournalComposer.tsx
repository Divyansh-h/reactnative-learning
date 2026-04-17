import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useAppTheme } from '../../context/ThemeContext';
import { Typography } from '../../theme/typography';
import { Spacing, Metrics } from '../../theme/colors';
import { MoodType } from '../../hooks/useJournalData';

export const MOODS: { type: MoodType; emoji: string; label: string }[] = [
  { type: 'happy', emoji: '😊', label: 'Happy' },
  { type: 'neutral', emoji: '😐', label: 'Neutral' },
  { type: 'sad', emoji: '😞', label: 'Sad' },
  { type: 'tired', emoji: '😴', label: 'Tired' },
];

interface JournalComposerProps {
  onSave: (mood: MoodType, text: string) => void;
}

const MoodPill = ({ 
  item, 
  isSelected, 
  onPress 
}: { 
  item: typeof MOODS[0]; 
  isSelected: boolean; 
  onPress: () => void 
}) => {
  const { colors } = useAppTheme();
  
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: withSpring(isSelected ? 1.15 : 1) }]
    };
  });

  return (
    <Animated.View style={animatedStyle}>
      <TouchableOpacity
        onPress={onPress}
        style={[
          styles.moodPill,
          { 
            backgroundColor: isSelected ? colors.primary : colors.card,
            borderColor: isSelected ? colors.primary : colors.border
          }
        ]}
      >
        <Text style={{ fontSize: 24 }}>{item.emoji}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

export const JournalComposer: React.FC<JournalComposerProps> = ({ onSave }) => {
  const { colors } = useAppTheme();
  const [selectedMood, setSelectedMood] = useState<MoodType>('happy');
  const [text, setText] = useState('');

  const handleSave = () => {
    if (!text.trim()) return;
    onSave(selectedMood, text.trim());
    setText('');
    setSelectedMood('happy');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[Typography.body, { color: colors.textSecondary, marginBottom: Spacing.s }]}>
        How are you feeling right now?
      </Text>
      
      <View style={styles.moodRow}>
        {MOODS.map(mood => (
          <MoodPill
            key={mood.type}
            item={mood}
            isSelected={selectedMood === mood.type}
            onPress={() => setSelectedMood(mood.type)}
          />
        ))}
      </View>

      <View style={[styles.inputContainer, { backgroundColor: colors.background, borderColor: colors.border }]}>
        <TextInput
          style={[Typography.body, { color: colors.textPrimary, minHeight: 80, textAlignVertical: 'top' }]}
          placeholder="Jot down your thoughts..."
          placeholderTextColor={colors.textSecondary}
          multiline
          value={text}
          onChangeText={setText}
        />
      </View>

      <TouchableOpacity 
        style={[styles.saveButton, { backgroundColor: colors.primary, opacity: text.trim() ? 1 : 0.5 }]}
        onPress={handleSave}
        disabled={!text.trim()}
      >
        <Ionicons name="send" size={16} color="#FFF" style={{ marginRight: 8 }} />
        <Text style={[Typography.button, { color: '#FFF' }]}>Save Entry</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Spacing.m,
    borderRadius: Metrics.borderRadius,
    borderWidth: 1,
    marginBottom: Spacing.m,
  },
  moodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.m,
  },
  moodPill: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputContainer: {
    borderWidth: 1,
    borderRadius: Metrics.borderRadiusSmall,
    padding: Spacing.s,
    marginBottom: Spacing.m,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.m,
    borderRadius: Metrics.borderRadiusSmall,
  }
});
