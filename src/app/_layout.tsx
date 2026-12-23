import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AlertsProvider } from '@/features/alerts';

/**
 * Root layout.
 *
 * Phase 0 scaffold only: a single route, no authentication guard and no
 * navigation chrome. The protected application shell (auth layout, tabs and
 * drawer) is introduced in Phase 2.
 *
 * Colours, spacing and typography are intentionally left to the shared design
 * system, which is created in Phase 1.
 */
export default function RootLayout() {
  return (
    <AlertsProvider>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
        </Stack>
      </SafeAreaProvider>
    </AlertsProvider>
  );
}
