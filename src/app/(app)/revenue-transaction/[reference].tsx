import { useLocalSearchParams, useRouter } from 'expo-router';

import { RevenueTransactionDetailScreen } from '@/features/revenue/components/RevenueTransactionDetailScreen';

/** Revenue transaction detail route. */
export default function RevenueTransactionDetailRoute() {
  const { reference } = useLocalSearchParams<{ reference: string }>();
  const router = useRouter();
  return (
    <RevenueTransactionDetailScreen
      reference={String(reference ?? '')}
      onBack={() => {
        if (router.canGoBack()) router.back();
        else router.replace('/(app)/(tabs)/revenue');
      }}
    />
  );
}
