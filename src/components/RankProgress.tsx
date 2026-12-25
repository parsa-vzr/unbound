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

  if (nextRankIndex === null) {
    return (
      <View style={styles.wrap}>
        <ThemedText themeColor="textSecondary" type="small" style={styles.milestone}>
          Max rank — absolute menace.
        </ThemedText>
      </View>
    );
  }

  const next = RANKS[nextRankIndex];
  const remainingMs = Math.max(0, next.unlockAfterMs - elapsedMs);
  const remainingDays = remainingMs / MS_PER_DAY;

  const remainingLabel =
    remainingMs > MS_PER_DAY
      ? `${Math.ceil(remainingDays)}d left`
      : `${Math.max(1, Math.ceil(remainingMs / (60 * 60 * 1000)))}h left`;

  const progressPct = Math.min(100, Math.max(0, progress * 100));

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <View style={styles.nextBlock}>
          <ThemedText themeColor="textSecondary" type="small" style={styles.kicker}>
            Next rank
          </ThemedText>
          <ThemedText type="smallBold" style={styles.nextName}>
            {next.name}
          </ThemedText>
        </View>
        <ThemedText style={[styles.remaining, { color: theme.accent }]} type="smallBold">
          {remainingLabel}
        </ThemedText>
      </View>

      <View style={[styles.track, { backgroundColor: theme.backgroundSelected }]}>
        <View
          style={[
            styles.fill,
            {
              backgroundColor: theme.accent,
              width: `${progressPct}%`,
            },
          ]}
        />
      </View>

      <ThemedText themeColor="textSecondary" type="small" style={styles.milestone}>
        Unlocks at {formatMilestoneDays(next.unlockAfterMs)}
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
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  nextBlock: {
    flex: 1,
    gap: 2,
  },
  kicker: {
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    fontSize: 11,
  },
  nextName: {
    fontSize: 17,
  },
  remaining: {
    letterSpacing: 0.3,
  },
  track: {
    height: 10,
    borderRadius: 5,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 5,
    minWidth: 4,
  },
  milestone: {
    fontSize: 13,
  },
});