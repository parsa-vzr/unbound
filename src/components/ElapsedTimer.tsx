import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { RankProgress } from '@/components/RankProgress';
import { ThemedText } from '@/components/themed-text';
import { Fonts, Spacing } from '@/constants/theme';
import { useElapsedMs } from '@/hooks/use-elapsed-ms';
import { progressToNextRank } from '@/lib/progression';
import { formatElapsedParts, pad2, padDays } from '@/lib/format-elapsed';

type ElapsedTimerProps = {
  startedAtMs: number;
};

function ElapsedTimerInner({ startedAtMs }: ElapsedTimerProps) {
  const elapsedMs = useElapsedMs(startedAtMs);
  const { days, hours, minutes, seconds } = formatElapsedParts(elapsedMs);
  const { progress, nextIndex } = progressToNextRank(elapsedMs);

  const showDays = days > 0;

  return (
    <View style={styles.wrap}>
      {showDays ? (
        <View style={styles.daysRow}>
          <ThemedText style={styles.days}>{padDays(days)}</ThemedText>
          <ThemedText themeColor="textSecondary" style={styles.daysLabel}>
            DAYS
          </ThemedText>
        </View>
      ) : null}
      <View style={styles.hmsRow}>
        <ThemedText style={showDays ? styles.hms : styles.hmsHero}>{pad2(hours)}</ThemedText>
        <ThemedText style={showDays ? styles.hmsSep : styles.hmsHeroSep}>:</ThemedText>
        <ThemedText style={showDays ? styles.hms : styles.hmsHero}>{pad2(minutes)}</ThemedText>
        <ThemedText style={showDays ? styles.hmsSep : styles.hmsHeroSep}>:</ThemedText>
        <ThemedText style={showDays ? styles.hms : styles.hmsHero}>{pad2(seconds)}</ThemedText>
      </View>
      <RankProgress progress={progress} nextRankIndex={nextIndex} elapsedMs={elapsedMs} />
    </View>
  );
}

export const ElapsedTimer = memo(ElapsedTimerInner);

const styles = StyleSheet.create({
  wrap: {
    alignSelf: 'stretch',
    alignItems: 'center',
    gap: Spacing.two,
  },
  daysRow: {
    alignItems: 'center',
    gap: Spacing.half,
  },
  days: {
    fontSize: 72,
    lineHeight: 76,
    fontWeight: '700',
    fontFamily: Fonts.mono,
    letterSpacing: 2,
  },
  daysLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 4,
  },
  hmsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  hms: {
    fontSize: 18,
    lineHeight: 24,
    fontFamily: Fonts.mono,
    fontWeight: '500',
    opacity: 0.85,
  },
  hmsSep: {
    fontSize: 18,
    lineHeight: 24,
    fontFamily: Fonts.mono,
    fontWeight: '500',
    opacity: 0.55,
  },
  hmsHero: {
    fontSize: 40,
    lineHeight: 46,
    fontFamily: Fonts.mono,
    fontWeight: '700',
  },
  hmsHeroSep: {
    fontSize: 40,
    lineHeight: 46,
    fontFamily: Fonts.mono,
    fontWeight: '700',
    opacity: 0.55,
  },
});