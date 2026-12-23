import { useLocalSearchParams, useRouter } from 'expo-router';

import { ReportDetailScreen } from '@/features/reports/components/ReportDetailScreen';

/** Report detail route. */
export default function ReportDetailRoute() {
  const { reference } = useLocalSearchParams<{ reference: string }>();
  const router = useRouter();
  return (
    <ReportDetailScreen
      reference={String(reference ?? '')}
      onBack={() => {
        if (router.canGoBack()) router.back();
        else router.replace('/(app)/(tabs)/reports');
      }}
    />
  );
}
