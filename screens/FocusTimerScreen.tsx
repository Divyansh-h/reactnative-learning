import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn } from 'react-native-reanimated';
import { GradientBackground } from '../components/GradientBackground';
import { CircularProgress } from '../components/timer/CircularProgress';
import { Typography } from '../theme/typography';
import { useAppTheme } from '../context/ThemeContext';
import { useTimer } from '../context/TimerContext';
import { useSensoryFeedback } from '../hooks/useSensoryFeedback';

const formatTime = (seconds: number) => {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
};

export const FocusTimerScreen = () => {
  const { colors, isDark } = useAppTheme();
  const { phase, timeRemaining, totalTime, startTimer, pauseTimer, resumeTimer, resetTimer } = useTimer();
  const { lightImpact } = useSensoryFeedback();
  const previousTimeRef = useRef(timeRemaining);
  const [label, setLabel] = useState('');

  const progress = totalTime > 0 ? timeRemaining / totalTime : 0;
  const isRunning = phase === 'focus' || phase === 'break';
  
  // Minimalist monochrome selection, or pure white for dark mode
  const progressColor = colors.textPrimary;

  useEffect(() => {
    // Heartbeat every 10 seconds logic
    if (isRunning && timeRemaining !== previousTimeRef.current) {
      if (timeRemaining % 10 === 0 && timeRemaining !== totalTime) {
        // Very faint, anchoring heartbeat pattern
        lightImpact();
      }
    }
    previousTimeRef.current = timeRemaining;
  }, [timeRemaining, isRunning, totalTime, lightImpact]);

  // Handle single tap for play/pause and long press for reset
  const handleTap = () => {
    lightImpact();
    if (phase === 'idle') startTimer();
    else if (phase === 'paused') resumeTimer();
    else pauseTimer();
  };

  const handleLongPress = () => {
    if (phase !== 'idle') {
      lightImpact();
      Alert.alert('Reset Timer', 'Are you sure you want to stop this session?', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reset', onPress: resetTimer, style: 'destructive' }
      ]);
    }
  };

  const statusLabel = phase === 'idle' ? 'Tap to start' : phase === 'paused' ? 'Tap to resume' : 'Tap to pause';

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.centerWrap}>
          <Animated.View entering={FadeIn.delay(300).duration(1000)} style={styles.centerWrap}>
            
            <TextInput
              style={[
                styles.labelInput, 
                Typography.h2, 
                { color: colors.textPrimary, borderBottomColor: colors.border }
              ]}
              placeholder="What are you focusing on?"
              placeholderTextColor={colors.textSecondary}
              value={label}
              onChangeText={setLabel}
              textAlign="center"
              editable={phase === 'idle'} // Only editable before starting
            />

            <TouchableOpacity 
               activeOpacity={0.9} 
               onPress={handleTap} 
               onLongPress={handleLongPress}
               delayLongPress={600}
               style={styles.touchArea}
            >
               <CircularProgress
                 size={320}
                 strokeWidth={2} // Ultra thin line
                 progress={progress}
                 trackColor={isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}
                 progressColor={progressColor}
               >
                 <Text style={[styles.timerText, { color: colors.textPrimary }]}>
                   {formatTime(timeRemaining)}
                 </Text>
                 <Text style={[Typography.caption, { color: colors.textSecondary, marginTop: 12, letterSpacing: 2, textTransform: 'uppercase' }]}>
                   {statusLabel}
                 </Text>
               </CircularProgress>
            </TouchableOpacity>

            {phase !== 'idle' && (
               <Text style={[Typography.caption, { color: colors.textSecondary, marginTop: 40 }]}>
                 Long press circle to stop session
               </Text>
            )}

          </Animated.View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingBottom: 120, // Clear tab bar
  },
  centerWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  labelInput: {
    marginBottom: 60,
    width: '80%',
    paddingBottom: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  touchArea: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerText: {
    fontSize: 72,
    fontWeight: '200',
    letterSpacing: 2,
    marginTop: 10,
  }
});
