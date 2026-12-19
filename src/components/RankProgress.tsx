import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { RANKS } from '@/data/ranks';
import { formatMilestoneDays } from '@/lib/progression';
import { MS_PER_DAY } from '@/lib/time';

type RankProgressProps = {
  progress: number;
  nextRankIndex: number | null;
  elapsedMs: number;
};

function RankProgressInner({ progress, nextRankIndex, elapsedMs }: RankProgressProps) {
  const theme = useTheme();
  const accent = theme.accent ?? theme.text;

  if (nextRankIndex === null) {
    return (
      <ThemedText themeColor="textSecondary" type="small" style={styles.label}>
        Max rank. Absolute menace.
      </ThemedText>
    );
  }

  const next = RANKS[nextRankIndex];
  const remainingMs = Math.max(0, next.unlockAfterMs - elapsedMs);
  const remainingDays = remainingMs / MS_PER_DAY;

  const remainingLabel =
    remainingDays >= 1
      ? `${Math.ceil(remainingDays)} day${Math.ceil(remainingDays) === 1 ? '' : 's'}`
      : `${Math.ceil(remainingMs / (60 * 60 * 1000))}h`;

  return (
    <View style={styles.wrap}>
      <View style={[styles.track, { backgroundColor: theme.backgroundElement }]}>
        <View
          style={[
            styles.fill,
            {
              backgroundColor: accent,
              width: `${Math.min(100, Math.max(0, progress * 100))}%`,
            },
          ]}
        />
      </View>
      <ThemedText themeColor="textSecondary" type="small" style={styles.label}>
        Next: {next.name} · {formatMilestoneDays(next.unlockAfterMs)} · {remainingLabel} left
      </ThemedText>
    </View>
  );
}

export const RankProgress = memo(RankProgressInner);

const styles = StyleSheet.create({
  wrap: {
    alignSelf: 'stretch',
    gap: Spacing.two,
  },
  track: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 3,
  },
  label: {
    textAlign: 'center',
  },
});