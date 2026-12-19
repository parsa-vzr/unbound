import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CharacterPreviewModal } from '@/components/CharacterPreviewModal';
import { JourneyGate } from '@/components/journey-gate';
import { PixelCharacter } from '@/components/PixelCharacter';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { RANKS, type RankDefinition } from '@/data/ranks';
import { useJourney } from '@/context/journey-context';
import { useRankIndex } from '@/hooks/use-rank-index';
import { formatMilestoneDays } from '@/lib/progression';

export default function CollectionScreen() {
  const { journey } = useJourney();
  const rankIndex = useRankIndex(journey?.startedAtMs ?? 0);
  const { width } = useWindowDimensions();
  const columns = width > 400 ? 3 : 2;
  const cellWidth = (width - Spacing.four * 2 - Spacing.two * (columns - 1)) / columns;

  const [preview, setPreview] = useState<RankDefinition | null>(null);
  const [previewIndex, setPreviewIndex] = useState(0);

  const data = useMemo(() => RANKS, []);

  if (!journey) {
    return null;
  }

  return (
    <JourneyGate>
      <ThemedView style={styles.container}>
        <SafeAreaView style={styles.safe}>
          <View style={styles.header}>
            <Pressable onPress={() => router.back()} hitSlop={12}>
              <ThemedText type="smallBold">← Back</ThemedText>
            </Pressable>
            <ThemedText type="smallBold" style={styles.title}>
              Collection
            </ThemedText>
            <View style={styles.headerSpacer} />
          </View>

          <FlatList
            data={data}
            key={columns}
            numColumns={columns}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.grid}
            columnWrapperStyle={columns > 1 ? styles.row : undefined}
            renderItem={({ item, index }) => {
              const unlocked = index <= rankIndex;
              return (
                <Pressable
                  disabled={!unlocked}
                  onPress={() => {
                    setPreview(item);
                    setPreviewIndex(index);
                  }}
                  style={[styles.cell, { width: cellWidth }]}>
                  <PixelCharacter
                    pattern={item.pattern}
                    palette={item.palette}
                    locked={!unlocked}
                    size={cellWidth * 0.72}
                  />
                  {unlocked ? (
                    <ThemedText type="small" numberOfLines={2} style={styles.cellLabel}>
                      {item.name}
                    </ThemedText>
                  ) : (
                    <ThemedText themeColor="textSecondary" type="small" style={styles.cellLabel}>
                      {formatMilestoneDays(item.unlockAfterMs)}
                    </ThemedText>
                  )}
                </Pressable>
              );
            }}
          />
        </SafeAreaView>
      </ThemedView>

      {preview ? (
        <CharacterPreviewModal
          rank={preview}
          rankNumber={previewIndex}
          visible={preview !== null}
          onClose={() => setPreview(null)}
        />
      ) : null}
    </JourneyGate>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
  },
  title: { flex: 1, textAlign: 'center' },
  headerSpacer: { width: 48 },
  grid: {
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.five,
    gap: Spacing.two,
  },
  row: {
    gap: Spacing.two,
  },
  cell: {
    alignItems: 'center',
    paddingVertical: Spacing.two,
    gap: Spacing.two,
  },
  cellLabel: {
    textAlign: 'center',
  },
});