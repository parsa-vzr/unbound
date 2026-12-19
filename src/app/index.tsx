import { router } from 'expo-router';
import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ElapsedTimer } from '@/components/ElapsedTimer';
import { HomeMenu } from '@/components/HomeMenu';
import { JourneyGate } from '@/components/journey-gate';
import { PixelCharacter } from '@/components/PixelCharacter';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useJourney } from '@/context/journey-context';
import { useRankIndex } from '@/hooks/use-rank-index';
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
  const { journey } = useJourney();
  const rankIndex = useRankIndex(journey?.startedAtMs ?? 0);

  if (!journey) {
    return null;
  }
  const rank = getRankByIndex(rankIndex);

  return (
    <JourneyGate>
      <ThemedView style={styles.container}>
        <SafeAreaView style={styles.safe}>
          <View style={styles.header}>
            <View style={styles.headerSpacer} />
            <HomeMenu onRename={() => {}} onReset={() => {}} />
          </View>

          <View style={styles.hero}>
            <CharacterStage rankIndex={rankIndex} />
            <ThemedText type="smallBold" style={styles.rankName}>
              {rank.name}
            </ThemedText>
            <ThemedText themeColor="textSecondary" type="small" style={styles.habit}>
              {journey.habitName}
            </ThemedText>
          </View>

          <ElapsedTimer startedAtMs={journey.startedAtMs} />

          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/collection')}
            style={styles.collectionBtn}>
            <ThemedText type="smallBold">Collection</ThemedText>
          </Pressable>
        </SafeAreaView>
      </ThemedView>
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