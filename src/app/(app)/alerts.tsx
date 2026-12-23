import { useRouter } from 'expo-router';

import { AlertsScreen } from '@/features/alerts/components/AlertsScreen';

/** Alerts & Notifications (Phase 7). */
export default function AlertsRoute() {
  const router = useRouter();
  return <AlertsScreen onSelectAlert={(id) => router.navigate(`/alerts/${id}`)} />;
}
