import { router } from 'expo-router';
import { memo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ElapsedTimer } from '@/components/ElapsedTimer';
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
import { useTheme } from '@/hooks/use-theme';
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
      <PixelCharacter pattern={rank.pattern} palette={rank.palette} size={14 * 8} />
    </View>
  );
});

export default function HomeScreen() {
  const theme = useTheme();
  const { journey, renameHabit, resetJourney } = useJourney();
  const rankIndex = useRankIndex(journey?.startedAtMs ?? 0);
  const { pendingRank, dismissUnlock } = useRankUnlock(journey?.startedAtMs ?? 0);

  const [renameOpen, setRenameOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [resetFading, setResetFading] = useState(false);

  if (!journey) {
    return null;
  }

  const rank = getRankByIndex(rankIndex);

  const handleReset = async () => {
    setResetFading(true);
    await resetJourney(Date.now());
    setTimeout(() => {
      setResetFading(false);
      setResetOpen(false);
    }, 520);
  };

  return (
    <JourneyGate>
      <ThemedView style={styles.container}>
        <SafeAreaView style={styles.safe}>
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

          <ElapsedTimer startedAtMs={journey.startedAtMs} />

          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/collection')}
            style={[styles.collectionBtn, { backgroundColor: theme.backgroundElement }]}>
            <ThemedText type="smallBold">Collection</ThemedText>
          </Pressable>
        </SafeAreaView>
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
        fadingOut={resetFading}
        onClose={() => setResetOpen(false)}
        onConfirm={handleReset}
      />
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
    justifyContent: 'flex-end',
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
  collectionBtn: {
    alignSelf: 'center',
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.five,
    marginBottom: Spacing.three,
    borderRadius: 999,
  },
});