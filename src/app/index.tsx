import { Redirect } from 'expo-router';

/**
 * Entry point. The application shell lives in the `(app)` group, so the root route
 * forwards into its first screen. Authentication is introduced in a later phase.
 */
export default function Index() {
  return <Redirect href="/(app)/(tabs)" />;
}
