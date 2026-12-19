import { useState } from 'react';
import { Modal, StyleSheet, TextInput, View } from 'react-native';

import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type RenameHabitModalProps = {
  visible: boolean;
  initialName: string;
  onClose: () => void;
  onSave: (name: string) => Promise<void>;
};

function RenameHabitForm({
  initialName,
  onClose,
  onSave,
}: Omit<RenameHabitModalProps, 'visible'>) {
  const theme = useTheme();
  const [name, setName] = useState(initialName);
  const [busy, setBusy] = useState(false);

  const save = async () => {
    const trimmed = name.trim();
    if (!trimmed) {
      return;
    }
    setBusy(true);
    try {
      await onSave(trimmed);
      onClose();
    } finally {
      setBusy(false);
    }
  };

  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <ThemedText type="smallBold">Rename habit</ThemedText>
      <TextInput
        value={name}
        onChangeText={setName}
        maxLength={80}
        autoFocus
        style={[
          styles.input,
          {
            color: theme.text,
            backgroundColor: theme.background,
            borderColor: theme.backgroundSelected,
          },
        ]}
      />
      <PrimaryButton label="Save" disabled={busy || !name.trim()} onPress={save} />
      <PrimaryButton label="Cancel" variant="secondary" onPress={onClose} />
    </ThemedView>
  );
}

export function RenameHabitModal({ visible, initialName, onClose, onSave }: RenameHabitModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        {visible ? (
          <RenameHabitForm key={initialName} initialName={initialName} onClose={onClose} onSave={onSave} />
        ) : null}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: Spacing.four,
  },
  card: {
    borderRadius: Spacing.four,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  input: {
    borderWidth: 1,
    borderRadius: Spacing.two,
    padding: Spacing.three,
    fontSize: 16,
  },
});