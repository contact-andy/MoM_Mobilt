import { useRouter } from 'expo-router';

import { LicenceListScreen } from '@/features/licences/components/LicenceListScreen';

/** Licence monitoring list (Phase 4). */
export default function LicencesRoute() {
  const router = useRouter();
  return <LicenceListScreen onSelectLicence={(id) => router.navigate(`/licence/${id}`)} />;
}
