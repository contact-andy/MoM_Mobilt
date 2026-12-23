import { useRouter } from 'expo-router';

import { ReportsScreen } from '@/features/reports/components/ReportsScreen';

/** Reports and compliance monitoring (Phase 6). */
export default function ReportsRoute() {
  const router = useRouter();
  return <ReportsScreen onSelectReport={(reference) => router.navigate(`/report/${reference}`)} />;
}
