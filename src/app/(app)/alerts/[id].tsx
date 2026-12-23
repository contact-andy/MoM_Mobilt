import { useLocalSearchParams, useRouter } from 'expo-router';

import { navigateTo } from '@/components/navigation/navigation';
import { getAlertById, useAlertsState } from '@/features/alerts';
import { AlertDetailScreen } from '@/features/alerts/components/AlertDetailScreen';

/** Alert detail route with deep links to the related module. */
export default function AlertDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { alerts, markAsRead, markAsUnread } = useAlertsState();
  const alert = getAlertById(alerts, String(id ?? ''));

  return (
    <AlertDetailScreen
      alert={alert}
      onBack={() => {
        if (router.canGoBack()) router.back();
        else router.replace('/(app)/alerts');
      }}
      onOpenRelated={(href) => navigateTo(href)}
      onMarkRead={() => alert && markAsRead(alert.id)}
      onMarkUnread={() => alert && markAsUnread(alert.id)}
    />
  );
}
