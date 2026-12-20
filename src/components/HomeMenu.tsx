import { useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type HomeMenuProps = {
  onRename: () => void;
  onReset: () => void;
  disabled?: boolean;
};

export function HomeMenu({ onRename, onReset, disabled = false }: HomeMenuProps) {
  const theme = useTheme();
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
  <>
    <Pressable
      accessibilityLabel="Menu"
      disabled={disabled}
      hitSlop={12}
      onPress={() => setOpen(true)}
      style={[styles.trigger, disabled && styles.triggerDisabled]}>
      <ThemedText type="subtitle" style={styles.dots}>
        ⋮
      </ThemedText>
    </Pressable>

    <Modal visible={open} transparent animationType="fade" onRequestClose={close}>
      <Pressable style={styles.backdrop} onPress={close}>
        <ThemedView
          type="backgroundElement"
          style={[styles.sheet, { borderColor: theme.backgroundSelected }]}>
          <Pressable
            onPress={() => {
              close();
              onRename();
            }}
            style={styles.item}>
            <ThemedText type="smallBold">Rename habit</ThemedText>
          </Pressable>
          <View style={[styles.divider, { backgroundColor: theme.backgroundSelected }]} />
          <Pressable
            onPress={() => {
              close();
              onReset();
            }}
            style={styles.item}>
            <ThemedText type="smallBold">Start new chapter</ThemedText>
            <ThemedText themeColor="textSecondary" type="small">
              Reset timer and collection
            </ThemedText>
          </Pressable>
        </ThemedView>
      </Pressable>
    </Modal>
  </>
  );
}

const styles = StyleSheet.create({
  trigger: {
    padding: Spacing.two,
  },
  triggerDisabled: {
    opacity: 0.35,
  },
  dots: {
    lineHeight: 28,
    fontWeight: '700',
  },
  backdrop: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingTop: 56,
    paddingRight: Spacing.three,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  sheet: {
    minWidth: 220,
    borderRadius: Spacing.three,
    borderWidth: 1,
    overflow: 'hidden',
  },
  item: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    gap: Spacing.half,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
  },
});