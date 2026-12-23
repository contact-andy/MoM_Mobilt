import { Redirect } from 'expo-router';

import { AuthLoadingScreen, LoginScreen } from '@/features/auth';
import { useAuth } from '@/features/auth/auth-state';

/**
 * Sign-in route.
 *
 * Authenticated users are forwarded to the application shell; otherwise the login
 * screen is shown. There is no registration or password-reset route.
 */
export default function LoginRoute() {
  const { status, signIn, notice, isMockMode } = useAuth();

  if (status === 'restoring') return <AuthLoadingScreen />;
  if (status === 'authenticated') return <Redirect href="/(app)/(tabs)" />;

  return <LoginScreen onSignIn={signIn} notice={notice} mockMode={isMockMode} />;
}
