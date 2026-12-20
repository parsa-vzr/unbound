import { Modal, StyleSheet, View } from 'react-native';

import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

type ResetJourneyModalProps = {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export function ResetJourneyModal({ visible, onClose, onConfirm }: ResetJourneyModalProps) {
  const confirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <ThemedView type="backgroundElement" style={styles.card}>
          <ThemedText type="subtitle" style={styles.title}>
            New chapter?
          </ThemedText>
          <ThemedText themeColor="textSecondary" style={styles.body}>
            Your timer and collection reset. Same you—fresh run. No shame, just a clean slate.
          </ThemedText>
          <PrimaryButton label="Start new chapter" onPress={confirm} />
          <PrimaryButton label="Keep going" variant="secondary" onPress={onClose} />
        </ThemedView>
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
});