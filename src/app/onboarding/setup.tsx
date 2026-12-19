import DateTimePicker, { type DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { JourneyGate } from '@/components/journey-gate';
import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useJourney } from '@/context/journey-context';
import { useTheme } from '@/hooks/use-theme';
import { validateStartDate } from '@/lib/progression';

type StartMode = 'now' | 'past';

export default function SetupScreen() {
  const theme = useTheme();
  const { startJourney } = useJourney();
  const [step, setStep] = useState<'habit' | 'date'>('habit');
  const [habitName, setHabitName] = useState('');
  const [startMode, setStartMode] = useState<StartMode>('now');
  const [pickedDate, setPickedDate] = useState(() => new Date(Date.now() - 86_400_000));
  const [showPicker, setShowPicker] = useState(Platform.OS === 'android');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const canContinueHabit = habitName.trim().length > 0;

  const onPickerChange = (_event: DateTimePickerEvent, date?: Date) => {
    if (Platform.OS === 'android') {
      setShowPicker(false);
    }
    if (date) {
      setPickedDate(date);
    }
  };

  const finish = async () => {
    setError(null);
    const startedAtMs = startMode === 'now' ? Date.now() : pickedDate.getTime();
    const validation = validateStartDate(startedAtMs);
    if (!validation.ok) {
      const messages: Record<string, string> = {
        future: 'Pick a time in the past or start now.',
        too_old: 'That date is too far back.',
        invalid: 'Invalid date.',
      };
      setError(messages[validation.reason]);
      return;
    }

    setSubmitting(true);
    try {
      await startJourney(habitName, startedAtMs);
      router.replace('/');
    } catch {
      setError('Could not start your journey. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <JourneyGate requireOnboarding redirectIfOnboarded="/">
      <ThemedView style={styles.container}>
        <SafeAreaView style={styles.safe}>
          <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            {step === 'habit' ? (
              <View style={styles.flex}>
                <ThemedText type="subtitle" style={styles.heading}>
                  What are you breaking free from?
                </ThemedText>
                <TextInput
                  value={habitName}
                  onChangeText={setHabitName}
                  placeholder="Name it. Be specific."
                  placeholderTextColor={theme.textSecondary}
                  style={[
                    styles.input,
                    {
                      color: theme.text,
                      borderColor: theme.backgroundElement,
                      backgroundColor: theme.backgroundElement,
                    },
                  ]}
                  autoFocus
                  maxLength={80}
                />
                <View style={styles.footer}>
                  <PrimaryButton
                    label="Continue"
                    disabled={!canContinueHabit}
                    onPress={() => setStep('date')}
                  />
                </View>
              </View>
            ) : (
              <View style={styles.flex}>
                <ThemedText type="subtitle" style={styles.heading}>
                  When did your journey start?
                </ThemedText>
                <ThemedText themeColor="textSecondary" style={styles.sub}>
                  Freeing yourself from: {habitName.trim()}
                </ThemedText>

                <View style={styles.modeRow}>
                  <ModeChip
                    label="Start now"
                    selected={startMode === 'now'}
                    onPress={() => setStartMode('now')}
                  />
                  <ModeChip
                    label="Earlier date"
                    selected={startMode === 'past'}
                    onPress={() => {
                      setStartMode('past');
                      if (Platform.OS === 'android') {
                        setShowPicker(true);
                      }
                    }}
                  />
                </View>

                {startMode === 'past' && (showPicker || Platform.OS === 'ios') ? (
                  <DateTimePicker
                    value={pickedDate}
                    mode="datetime"
                    maximumDate={new Date()}
                    onChange={onPickerChange}
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  />
                ) : null}

                {error ? (
                  <ThemedText style={styles.error} type="small">
                    {error}
                  </ThemedText>
                ) : null}

                <View style={styles.footer}>
                  <PrimaryButton
                    label="Start journey"
                    disabled={submitting}
                    onPress={finish}
                  />
                  <Pressable onPress={() => setStep('habit')} style={styles.back}>
                    <ThemedText themeColor="textSecondary" type="small">
                      Back
                    </ThemedText>
                  </Pressable>
                </View>
              </View>
            )}
          </KeyboardAvoidingView>
        </SafeAreaView>
      </ThemedView>
    </JourneyGate>
  );
}

function ModeChip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        {
          backgroundColor: selected ? theme.text : theme.backgroundElement,
        },
      ]}>
      <ThemedText
        type="smallBold"
        style={{ color: selected ? theme.background : theme.text }}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: { flex: 1, paddingHorizontal: Spacing.four },
  flex: { flex: 1, paddingTop: Spacing.four },
  heading: { marginBottom: Spacing.three },
  sub: { marginBottom: Spacing.three },
  input: {
    borderWidth: 1,
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    fontSize: 18,
    marginTop: Spacing.two,
  },
  modeRow: {
    flexDirection: 'row',
    gap: Spacing.two,
    marginBottom: Spacing.three,
  },
  chip: {
    flex: 1,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.two,
    alignItems: 'center',
  },
  footer: {
    marginTop: 'auto',
    paddingBottom: Spacing.four,
    gap: Spacing.two,
  },
  back: { alignItems: 'center', paddingVertical: Spacing.two },
  error: { color: '#FF3B5C', marginTop: Spacing.two },
});