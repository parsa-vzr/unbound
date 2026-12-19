import { router } from 'expo-router';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { JourneyGate } from '@/components/journey-gate';
import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

export default function WelcomeScreen() {
  return (
    <JourneyGate requireOnboarding redirectIfOnboarded="/">
      <ThemedView style={styles.container}>
        <SafeAreaView style={styles.safe}>
          <ThemedView style={styles.content}>
            <ThemedText type="subtitle" style={styles.title}>
              Unbound
            </ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.body}>
              Track how long you’ve stayed free. Level up through absurd meme ranks. No guilt—just
              progress.
            </ThemedText>
          </ThemedView>
          <PrimaryButton label="Get Started" onPress={() => router.push('/onboarding/setup')} />
        </SafeAreaView>
      </ThemedView>
    </JourneyGate>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.four,
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: Spacing.three,
  },
  title: {
    letterSpacing: -0.5,
  },
  body: {
    fontSize: 18,
    lineHeight: 28,
  },
});