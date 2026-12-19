import { Redirect, type Href } from 'expo-router';
import { type PropsWithChildren } from 'react';
import { ActivityIndicator, StyleSheet } from 'react-native';

import { ThemedView } from '@/components/themed-view';
import { useJourney } from '@/context/journey-context';

type JourneyGateProps = PropsWithChildren<{
  requireOnboarding?: boolean;
  redirectIfOnboarded?: Href;
}>;

export function JourneyGate({
  children,
  requireOnboarding = false,
  redirectIfOnboarded,
}: JourneyGateProps) {
  const { hydrated, journey } = useJourney();

  if (!hydrated) {
    return (
      <ThemedView style={styles.loading}>
        <ActivityIndicator />
      </ThemedView>
    );
  }

  const onboarded = journey?.hasCompletedOnboarding === true;

  if (requireOnboarding && onboarded && redirectIfOnboarded) {
    return <Redirect href={redirectIfOnboarded} />;
  }

  if (!requireOnboarding && !onboarded) {
    return <Redirect href="/onboarding/welcome" />;
  }

  return children;
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});