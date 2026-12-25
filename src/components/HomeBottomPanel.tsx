import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ElapsedTimer } from '@/components/ElapsedTimer';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type HomeBottomPanelProps = {
  startedAtMs: number;
};

export function HomeBottomPanel({ startedAtMs }: HomeBottomPanelProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <ThemedView
      type="backgroundElement"
      style={[
        styles.panel,
        {
          borderColor: theme.backgroundSelected,
          paddingBottom: Math.max(insets.bottom, Spacing.three),
        },
      ]}>
      <View style={[styles.handle, { backgroundColor: theme.backgroundSelected }]} />

      <ElapsedTimer startedAtMs={startedAtMs} />

      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/collection')}
        style={({ pressed }) => [
          styles.collection,
          {
            backgroundColor: theme.text,
            opacity: pressed ? 0.88 : 1,
          },
        ]}>
        <ThemedText type="smallBold" style={{ color: theme.background }}>
          View collection
        </ThemedText>
        <ThemedText type="smallBold" style={{ color: theme.background, opacity: 0.75 }}>
          →
        </ThemedText>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  panel: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: Spacing.two,
    paddingHorizontal: Spacing.four,
    gap: Spacing.three,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    marginBottom: Spacing.one,
  },
  collection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.four,
    borderRadius: Spacing.three,
  },
});