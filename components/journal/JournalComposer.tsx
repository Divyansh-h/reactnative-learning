import React, { useState, useEffect } from 'react';
import { 
  View, Text, StyleSheet, TouchableOpacity, TextInput, 
  Modal, Keyboard, LayoutAnimation, UIManager, Platform 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../../context/ThemeContext';
import { Typography } from '../../theme/typography';
import { Spacing, Metrics } from '../../theme/colors';
import { MoodType } from '../../hooks/useJournalData';
import { useSensoryFeedback } from '../../hooks/useSensoryFeedback';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export const MOODS: { type: MoodType; emoji: string; label: string }[] = [
  { type: 'happy', emoji: '😊', label: 'Happy' },
  { type: 'neutral', emoji: '😐', label: 'Neutral' },
  { type: 'sad', emoji: '😞', label: 'Sad' },
  { type: 'tired', emoji: '😴', label: 'Tired' },
];

export const JournalComposer = ({ onSave }: { onSave: (m: MoodType, t: string) => void }) => {
  const { colors, isDark } = useAppTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState('');
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [selectedMood, setSelectedMood] = useState<MoodType>('happy');
  const { lightImpact } = useSensoryFeedback();

  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
    
    const showSub = Keyboard.addListener(showEvent, () => {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setKeyboardVisible(true);
    });
    const hideSub = Keyboard.addListener(hideEvent, () => {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setKeyboardVisible(false);
    });
    return () => { showSub.remove(); hideSub.remove(); };
  }, []);

  const openComposer = () => {
    setSelectedMood('happy');
    setIsOpen(true);
  };

  const handleSave = () => {
    if (!text.trim()) return;
    onSave(selectedMood, text.trim());
    setText('');
    setIsOpen(false);
    Keyboard.dismiss();
  };

  const handleMoodSelect = (mood: MoodType) => {
    lightImpact();
    setSelectedMood(mood);
  };

  return (
    <>
      <TouchableOpacity onPress={openComposer} activeOpacity={0.7} style={[styles.trigger, { backgroundColor: colors.card, borderColor: colors.border }]}>
         <Text style={[Typography.body, { color: colors.textSecondary }]}>What's on your mind right now?</Text>
         <Ionicons name="pencil" size={20} color={colors.textPrimary} />
      </TouchableOpacity>

      <Modal visible={isOpen} animationType="slide" transparent>
         <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.background }]}>
            
            {/* Header */}
            <View style={[styles.modalHeader, { top: isKeyboardVisible ? 20 : 60 }]}>
              <TouchableOpacity onPress={() => setIsOpen(false)} style={styles.closeBtn}>
                 <Ionicons name="close" size={28} color={colors.textPrimary} />
              </TouchableOpacity>
              <Text style={[Typography.h2, { color: colors.textPrimary, letterSpacing: -1 }]}>Reflection</Text>
              <View style={{ width: 28 }} />
            </View>

            <View style={[styles.composerBody, { paddingTop: isKeyboardVisible ? 80 : 120 }]}>
              
              {/* Simple row of mood selectors replacing the complex slider */}
              {!isKeyboardVisible && (
                <View style={styles.moodSelectorRow}>
                  {MOODS.map(m => {
                    const isSelected = m.type === selectedMood;
                    return (
                      <TouchableOpacity 
                        key={m.type}
                        onPress={() => handleMoodSelect(m.type)}
                        activeOpacity={0.7}
                        style={[
                          styles.moodButton, 
                          { 
                            backgroundColor: isSelected ? colors.textPrimary : 'transparent',
                            borderColor: isSelected ? colors.textPrimary : colors.border
                          }
                        ]}
                      >
                        <Text style={{ fontSize: 24 }}>{m.emoji}</Text>
                        <Text style={[Typography.caption, { 
                          color: isSelected ? colors.background : colors.textSecondary,
                          marginTop: 4,
                          fontWeight: isSelected ? '600' : '400'
                        }]}>
                          {m.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              )}

              <View style={[
                  styles.inputWrapper, 
                  { 
                    flex: isKeyboardVisible ? 1 : 0.6, 
                    borderColor: colors.border,
                    backgroundColor: colors.card
                  }
              ]}>
                 <TextInput
                    style={[styles.input, Typography.body, { color: colors.textPrimary }]}
                    placeholder={`Why do you feel ${selectedMood}?`}
                    placeholderTextColor={colors.textSecondary}
                    multiline
                    autoFocus
                    value={text}
                    onChangeText={setText}
                 />
              </View>

            </View>

            {/* Footer */}
            <View style={[styles.footer, { paddingBottom: isKeyboardVisible ? 20 : 60 }]}>
              <TouchableOpacity 
                 disabled={!text.trim()}
                 onPress={handleSave}
                 activeOpacity={0.8}
                 style={[styles.saveBtn, { 
                   backgroundColor: colors.textPrimary, 
                   opacity: text.trim() ? 1 : 0.5 
                 }]}
              >
                 <Text style={[Typography.button, { color: colors.background }]}>Save Entry</Text>
              </TouchableOpacity>
            </View>
         </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  trigger: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.m,
    borderRadius: Metrics.borderRadiusSmall,
    borderWidth: 1,
    marginBottom: Spacing.m,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 10,
  },
  closeBtn: {
    padding: Spacing.s,
  },
  composerBody: {
    flex: 1,
    paddingBottom: Spacing.l,
    paddingHorizontal: Spacing.m,
  },
  moodSelectorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.l,
  },
  moodButton: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 12,
    borderRadius: Metrics.borderRadiusSmall,
    borderWidth: 1,
    alignItems: 'center',
  },
  inputWrapper: {
    borderRadius: Metrics.borderRadiusSmall,
    borderWidth: 1,
    overflow: 'hidden',
    padding: 2,
  },
  input: {
    flex: 1,
    padding: Spacing.m,
    paddingTop: Spacing.m,
    textAlignVertical: 'top',
    fontSize: 16,
    lineHeight: 24,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.m,
  },
  saveBtn: {
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
