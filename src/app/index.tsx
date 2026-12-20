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
import { useRelapseCountdown } from '@/hooks/use-relapse-countdown';
import { useRankIndex } from '@/hooks/use-rank-index';
import { useRankUnlock } from '@/hooks/use-rank-unlock';
import { getCurrentRankIndex, getElapsedMs, getRankByIndex } from '@/lib/progression';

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
  const finishRelapse = useCallback(async () => {
    await resetJourney(Date.now());
  }, [resetJourney]);
  const { displayElapsedMs, isRelapsing, startRelapse } = useRelapseCountdown(finishRelapse);

  const liveRankIndex = useRankIndex(journey?.startedAtMs ?? 0);
  const rankIndex =
    displayElapsedMs != null
      ? getCurrentRankIndex(displayElapsedMs)
      : liveRankIndex;
  const { pendingRank, dismissUnlock } = useRankUnlock(
    isRelapsing || !journey ? undefined : journey.startedAtMs,
  );

  const [renameOpen, setRenameOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  const rank = journey ? getRankByIndex(rankIndex) : null;

  const beginRelapse = () => {
    if (!journey) {
      return;
    }
    startRelapse(getElapsedMs(journey.startedAtMs));
  };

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
              disabled={isRelapsing}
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

        <HomeBottomPanel
          startedAtMs={journey.startedAtMs}
          displayElapsedMs={displayElapsedMs}
          collectionDisabled={isRelapsing}
        />
      </ThemedView>

      {pendingRank && !isRelapsing ? (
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
        onConfirm={beginRelapse}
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
    letterSpacing: 0.5,
  },
  habit: {
    textAlign: 'center',
    paddingHorizontal: Spacing.four,
  },
});