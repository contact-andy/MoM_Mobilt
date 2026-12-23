import { useRouter } from 'expo-router';

import { RevenueScreen } from '@/features/revenue/components/RevenueScreen';

/** Revenue monitoring list (Phase 5). */
export default function RevenueRoute() {
  const router = useRouter();
  return (
    <RevenueScreen
      onSelectTransaction={(reference) => router.navigate(`/revenue-transaction/${reference}`)}
    />
  );
}
