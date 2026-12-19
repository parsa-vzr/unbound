import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { PixelCharacter } from '@/components/PixelCharacter';
import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { RankDefinition } from '@/data/ranks';
import { formatMilestoneDays } from '@/lib/progression';

type CharacterPreviewModalProps = {
  rank: RankDefinition;
  rankNumber: number;
  visible: boolean;
  onClose: () => void;
};

export function CharacterPreviewModal({
  rank,
  rankNumber,
  visible,
  onClose,
}: CharacterPreviewModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable onPress={(e) => e.stopPropagation()}>
          <ThemedView type="backgroundElement" style={styles.card}>
            <PixelCharacter pattern={rank.pattern} palette={rank.palette} size={14 * 10} />
            <ThemedText type="subtitle" style={styles.name}>
              {rank.name}
            </ThemedText>
            <ThemedText themeColor="textSecondary" type="small">
              Rank {rankNumber + 1} · {formatMilestoneDays(rank.unlockAfterMs)}
            </ThemedText>
            <ThemedText style={styles.desc}>{rank.description}</ThemedText>
            <PrimaryButton label="Close" variant="secondary" onPress={onClose} />
          </ThemedView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    padding: Spacing.four,
  },
  card: {
    borderRadius: Spacing.four,
    padding: Spacing.four,
    alignItems: 'center',
    gap: Spacing.two,
  },
  name: {
    textAlign: 'center',
    fontSize: 28,
  },
  desc: {
    textAlign: 'center',
    lineHeight: 22,
    marginVertical: Spacing.two,
  },
});