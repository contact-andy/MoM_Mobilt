import { useRouter } from 'expo-router';

import { AccessDeniedScreen, useAuth } from '@/features/auth';

/** Access-denied state for a 403 or an unauthorized route. The session is preserved. */
export default function AccessDeniedRoute() {
  const { clearAccessDenied, user } = useAuth();
  const router = useRouter();

  return (
    <AccessDeniedScreen
      regionScope={user?.dataScope.region ?? null}
      onBack={() => {
        clearAccessDenied();
        router.replace('/(app)/(tabs)');
      }}
    />
  );
}
