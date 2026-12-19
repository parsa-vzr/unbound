import { useState } from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import Animated, { FadeOut, ZoomOut } from 'react-native-reanimated';

import { PixelCharacter } from '@/components/PixelCharacter';
import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { RANKS } from '@/data/ranks';

type ResetJourneyModalProps = {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  fadingOut: boolean;
};

export function ResetJourneyModal({
  visible,
  onClose,
  onConfirm,
  fadingOut,
}: ResetJourneyModalProps) {
  const [busy, setBusy] = useState(false);
  const first = RANKS[0];

  const confirm = async () => {
    setBusy(true);
    try {
      await onConfirm();
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        {!fadingOut ? (
          <ThemedView type="backgroundElement" style={styles.card}>
            <ThemedText type="subtitle" style={styles.title}>
              New chapter?
            </ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.body}>
              Your timer and collection reset. Same you—fresh run. No shame, just a clean slate.
            </ThemedText>
            <Animated.View exiting={FadeOut.duration(400)}>
              <PixelCharacter pattern={first.pattern} palette={first.palette} size={14 * 7} />
            </Animated.View>
            <PrimaryButton
              label="Start new chapter"
              disabled={busy}
              onPress={confirm}
            />
            <PrimaryButton label="Keep going" variant="secondary" onPress={onClose} />
          </ThemedView>
        ) : (
          <Animated.View exiting={ZoomOut.duration(500)} style={styles.fadeHero}>
            <PixelCharacter pattern={first.pattern} palette={first.palette} size={14 * 12} />
            <ThemedText type="smallBold" style={styles.fadeText}>
              Chapter 2 loading…
            </ThemedText>
          </Animated.View>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'center',
    padding: Spacing.four,
  },
  card: {
    borderRadius: Spacing.four,
    padding: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
  },
  title: { textAlign: 'center' },
  body: { textAlign: 'center', lineHeight: 22 },
  fadeHero: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.three,
  },
  fadeText: { letterSpacing: 1 },
});