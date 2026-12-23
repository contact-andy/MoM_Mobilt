import { useRouter } from 'expo-router';
import { useEffect } from 'react';

import { AuthLoadingScreen, LoginScreen } from '@/features/auth';
import { useAuth } from '@/features/auth/auth-state';

/**
 * Sign-in route.
 *
 * Authenticated users are forwarded to the application shell. A loading screen is
 * rendered during the transition so the user never sees a blank white page between
 * login and the dashboard. There is no registration or password-reset route.
 */
export default function LoginRoute() {
  const { status, signIn, notice } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (status === 'authenticated') router.replace('/(app)/(tabs)');
  }, [status, router]);

  if (status === 'restoring') return <AuthLoadingScreen />;
  if (status === 'authenticated') return <AuthLoadingScreen message="Signing you in…" />;

  return <LoginScreen onSignIn={signIn} notice={notice} />;
}
