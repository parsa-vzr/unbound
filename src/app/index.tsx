import { Fragment, memo, useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HomeBottomPanel } from '@/components/HomeBottomPanel';
import { HomeMenu } from '@/components/HomeMenu';
import { JourneyGate } from '@/components/journey-gate';
import { PixelCharacter } from '@/components/PixelCharacter';
import { RankUnlockModal } from '@/components/RankUnlockModal';
import { RenameHabitModal } from '@/components/RenameHabitModal';
import { ResetJourneyModal } from '@/components/ResetJourneyModal';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useJourney } from '@/context/journey-context';
import { useRankIndex } from '@/hooks/use-rank-index';
import { useRankUnlock } from '@/hooks/use-rank-unlock';
import { getRankByIndex } from '@/lib/progression';

const CharacterStage = memo(function CharacterStage({
  rankIndex,
}: {
  rankIndex: number;
}) {
  const rank = getRankByIndex(rankIndex);
  return (
    <View style={styles.characterWrap}>
      <PixelCharacter characterId={rank.id} size={248} />
    </View>
  );
});

export default function HomeScreen() {
  const { journey, renameHabit, resetJourney } = useJourney();
  const rankIndex = useRankIndex(journey?.startedAtMs ?? 0);
  const { pendingRank, dismissUnlock } = useRankUnlock(journey?.startedAtMs);

  const [renameOpen, setRenameOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  const rank = journey ? getRankByIndex(rankIndex) : null;

  const confirmReset = useCallback(async () => {
    await resetJourney(Date.now());
  }, [resetJourney]);

  return (
    <JourneyGate>
      {journey && rank ? (
      <Fragment>
      <ThemedView style={styles.container}>
        <SafeAreaView style={styles.safe} edges={['top']}>
          <View style={styles.header}>
            <View style={styles.headerSpacer} />
            <HomeMenu
              onRename={() => setRenameOpen(true)}
              onReset={() => setResetOpen(true)}
            />
          </View>

          <Animated.View entering={FadeIn.duration(320)} style={styles.hero}>
            <CharacterStage rankIndex={rankIndex} />
            <ThemedText type="smallBold" style={styles.rankName}>
              {rank.name}
            </ThemedText>
            <ThemedText themeColor="textSecondary" type="small" style={styles.habit}>
              {journey.habitName}
            </ThemedText>
          </Animated.View>
        </SafeAreaView>

        <HomeBottomPanel startedAtMs={journey.startedAtMs} />
      </ThemedView>

      {pendingRank ? (
        <RankUnlockModal
          rank={pendingRank}
          visible
          onDismiss={dismissUnlock}
        />
      ) : null}

      <RenameHabitModal
        visible={renameOpen}
        initialName={journey.habitName}
        onClose={() => setRenameOpen(false)}
        onSave={renameHabit}
      />

      <ResetJourneyModal
        visible={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={confirmReset}
      />
      </Fragment>
      ) : null}
    </JourneyGate>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: {
    flex: 1,
    paddingHorizontal: Spacing.three,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerSpacer: { flex: 1 },
  hero: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    paddingBottom: Spacing.two,
  },
  characterWrap: {
    padding: Spacing.three,
  },
  rankName: {
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  habit: {
    textAlign: 'center',
    paddingHorizontal: Spacing.four,
  },
});
