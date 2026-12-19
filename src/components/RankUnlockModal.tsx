import { Modal, StyleSheet } from 'react-native';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';

import { PixelCharacter } from '@/components/PixelCharacter';
import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { RankDefinition } from '@/data/ranks';
import { useTheme } from '@/hooks/use-theme';

type RankUnlockModalProps = {
  rank: RankDefinition;
  visible: boolean;
  onDismiss: () => void;
};

export function RankUnlockModal({ rank, visible, onDismiss }: RankUnlockModalProps) {
  const theme = useTheme();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onDismiss}>
      <ThemedView style={styles.backdrop}>
        <Animated.View
          entering={ZoomIn.duration(380).springify().damping(18)}
          style={[styles.card, { borderColor: theme.accent }]}>
          <Animated.View entering={FadeIn.delay(80)}>
            <ThemedText type="smallBold" style={[styles.badge, { color: theme.accent }]}>
              NEW RANK
            </ThemedText>
            <PixelCharacter pattern={rank.pattern} palette={rank.palette} size={14 * 11} />
            <ThemedText type="subtitle" style={styles.name}>
              {rank.name}
            </ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.desc}>
              {rank.description}
            </ThemedText>
            <PrimaryButton label="Let’s go" onPress={onDismiss} />
          </Animated.View>
        </Animated.View>
      </ThemedView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.72)',
    justifyContent: 'center',
    padding: Spacing.four,
  },
  card: {
    borderWidth: 2,
    borderRadius: Spacing.four,
    padding: Spacing.four,
    alignItems: 'center',
    gap: Spacing.two,
  },
  badge: {
    textAlign: 'center',
    letterSpacing: 3,
    marginBottom: Spacing.two,
  },
  name: {
    textAlign: 'center',
    marginTop: Spacing.two,
  },
  desc: {
    textAlign: 'center',
    marginVertical: Spacing.three,
    lineHeight: 22,
  },
});