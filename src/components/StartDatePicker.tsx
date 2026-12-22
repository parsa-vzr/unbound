import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { Platform, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type StartDatePickerProps = {
  value: Date;
  onChange: (date: Date) => void;
};

function mergeDatePart(base: Date, next: Date): Date {
  const merged = new Date(base);
  merged.setFullYear(next.getFullYear(), next.getMonth(), next.getDate());
  return merged;
}

function mergeTimePart(base: Date, next: Date): Date {
  const merged = new Date(base);
  merged.setHours(next.getHours(), next.getMinutes(), 0, 0);
  return merged;
}

export function openAndroidStartPicker(value: Date, onChange: (date: Date) => void) {
  DateTimePickerAndroid.open({
    value,
    mode: 'date',
    maximumDate: new Date(),
    onValueChange: (_event, selectedDate) => {
      const withDate = mergeDatePart(value, selectedDate);
      // Let the date dialog finish dismissing before presenting time.
      setTimeout(() => {
        DateTimePickerAndroid.open({
          value: withDate,
          mode: 'time',
          onValueChange: (_timeEvent, selectedTime) => {
            onChange(mergeTimePart(withDate, selectedTime));
          },
          onDismiss: () => {
            onChange(withDate);
          },
        });
      }, 0);
    },
  });
}

export function StartDatePicker({ value, onChange }: StartDatePickerProps) {
  const theme = useTheme();

  if (Platform.OS === 'android') {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Change start date and time"
        onPress={() => openAndroidStartPicker(value, onChange)}
        style={[styles.androidValue, { backgroundColor: theme.backgroundElement }]}>
        <ThemedText type="smallBold">{value.toLocaleString()}</ThemedText>
        <ThemedText themeColor="textSecondary" type="small">
          Tap to change
        </ThemedText>
      </Pressable>
    );
  }

  if (Platform.OS === 'web') {
    return (
      <View style={styles.androidValue}>
        <ThemedText type="smallBold">{value.toLocaleString()}</ThemedText>
      </View>
    );
  }

  return (
    <DateTimePicker
      value={value}
      mode="datetime"
      maximumDate={new Date()}
      display="spinner"
      onValueChange={(_event, date) => onChange(date)}
    />
  );
}

const styles = StyleSheet.create({
  androidValue: {
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    gap: Spacing.one,
  },
});
