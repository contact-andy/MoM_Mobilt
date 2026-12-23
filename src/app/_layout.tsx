import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AlertsProvider } from '@/features/alerts';
import { AuthProvider } from '@/features/auth';

/**
 * Root layout.
 *
 * Provides the safe-area, authentication and alert state to the whole app, then renders
 * the router stack. Route protection lives in the `(app)` layout and the login route.
 */
export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <AlertsProvider>
          <StatusBar style="dark" />
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="login" />
          </Stack>
        </AlertsProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
