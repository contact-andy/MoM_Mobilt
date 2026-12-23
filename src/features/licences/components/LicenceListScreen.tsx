import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DrawerMenuButton } from '@/components/navigation';
import { AppText } from '@/components/ui/AppText';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { EmptyState, ErrorState, LoadingState } from '@/components/ui/state/StateViews';
import { TextField } from '@/components/ui/TextField';
import { surface, text as textColors } from '@/constants/theme/colors';
import { layout, spacing } from '@/constants/theme/spacing';

import { DEFAULT_LICENCE_FILTERS, MOCK_TODAY, filterLicences } from '../mock';
import { useLicences } from '../service';
import type { ExpiryBucket, Licence, LicenceFilters } from '../types';

import { ExpirySummaryCard } from './ExpirySummaryCard';
import { LicenceCard } from './LicenceCard';
import { LicenceFilterPanel } from './LicenceFilterPanel';

export interface LicenceListScreenProps {
  readonly onSelectLicence: (id: string) => void;
  /** Allows tests and future API integration to drive loading/error states. */
  readonly loading?: boolean;
  readonly error?: string | null;
  readonly onRetry?: () => void;
}

/** Read-only licence monitoring list with search, filters and expiry buckets. */
export function LicenceListScreen({
  onSelectLicence,
  loading = false,
  error = null,
  onRetry,
}: LicenceListScreenProps) {
  const [filters, setFilters] = useState<LicenceFilters>(DEFAULT_LICENCE_FILTERS);
  const today = useMemo(() => new Date(`${MOCK_TODAY}T00:00:00Z`), []);
  const { data: licences } = useLicences();
  const records = useMemo(() => licences ?? [], [licences]);
  const results = useMemo(() => filterLicences(records, filters, today), [records, filters, today]);

  const renderItem = ({ item }: { item: Licence }) => (
    <LicenceCard licence={item} today={today} onPress={() => onSelectLicence(item.id)} />
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title="Licences"
        subtitle="Monitoring · illustrative data"
        leftSlot={<DrawerMenuButton />}
        style={styles.header}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        testID="licence-list"
      >
        <View style={styles.headerStack}>
          <AppText variant="caption" color={textColors.secondary}>
            Read-only inspection of existing licences. Not an application workflow. Figures are
            illustrative mock data.
          </AppText>

          <TextField
            label="Search licences"
            value={filters.search}
            onChangeText={(search) => setFilters((prev) => ({ ...prev, search }))}
            placeholder="Number, holder, mineral, region"
            leftIcon="search-outline"
            variant="boxed"
            testID="licence-search"
          />

          <ExpirySummaryCard
            licences={records}
            today={today}
            selectedBucket={filters.expiry}
            onSelectBucket={(expiry: ExpiryBucket | 'All') =>
              setFilters((prev) => ({ ...prev, expiry }))
            }
          />

          <LicenceFilterPanel
            filters={filters}
            onChange={setFilters}
            onReset={() => setFilters(DEFAULT_LICENCE_FILTERS)}
          />

          <AppText variant="label" color={textColors.primary}>
            {results.length} {results.length === 1 ? 'licence' : 'licences'}
          </AppText>
        </View>

        {loading ? (
          <LoadingState message="Loading licences…" skeletonLines={5} testID="licence-loading" />
        ) : error ? (
          <ErrorState
            title="Licences unavailable"
            message={error}
            onRetry={onRetry}
            testID="licence-error"
          />
        ) : results.length === 0 ? (
          <EmptyState
            title="No licences match"
            message="Try a different search term or reset your filters."
            actionLabel="Reset filters"
            onActionPress={() => setFilters(DEFAULT_LICENCE_FILTERS)}
            testID="licence-empty"
          />
        ) : null}

        {!loading && !error ? results.map((item) => renderItem({ item })) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: surface.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.giant,
  },
  headerStack: {
    gap: layout.cardGap,
    marginBottom: spacing.md,
  },
});
