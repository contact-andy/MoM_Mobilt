import { useLocalSearchParams, useRouter } from 'expo-router';

import { LicenceDetailScreen } from '@/features/licences/components/LicenceDetailScreen';

/** Licence detail route. */
export default function LicenceDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  return (
    <LicenceDetailScreen
      licenceId={String(id ?? '')}
      onBack={() => {
        if (router.canGoBack()) router.back();
        else router.replace('/(app)/(tabs)/licences');
      }}
    />
  );
}
