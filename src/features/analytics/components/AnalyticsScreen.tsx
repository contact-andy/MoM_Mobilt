import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DrawerMenuButton } from '@/components/navigation';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { DataSourceBadge } from '@/components/ui/DataSourceBadge';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { ErrorState, LoadingState } from '@/components/ui/state/StateViews';
import { surface, text as textColors } from '@/constants/theme/colors';
import { layout, spacing } from '@/constants/theme/spacing';
import { PERIOD_OPTIONS, SCOPE_OPTIONS } from '@/features/dashboard/mock';

import { DEFAULT_ANALYTICS_PERIOD, DEFAULT_ANALYTICS_SCOPE } from '../mock';
import { useAnalyticsSnapshot } from '../service';

import { AnalyticsOverview } from './AnalyticsOverview';
import { ComplianceAnalyticsSection } from './ComplianceAnalyticsSection';
import { LicenceAnalyticsSection } from './LicenceAnalyticsSection';
import { RegionalPerformanceSection } from './RegionalPerformanceSection';
import { RevenueAnalyticsSection } from './RevenueAnalyticsSection';

export interface AnalyticsScreenProps {
  readonly loading?: boolean;
  readonly error?: string | null;
  readonly onRetry?: () => void;
}

/** Cross-module executive analytics with period and scope selection. */
export function AnalyticsScreen({ loading = false, error = null, onRetry }: AnalyticsScreenProps) {
  const [period, setPeriod] = useState(DEFAULT_ANALYTICS_PERIOD);
  const [scope, setScope] = useState(DEFAULT_ANALYTICS_SCOPE);
  const query = useAnalyticsSnapshot({ period, scope });

  const queryError = query.error?.toUserMessage() ?? null;
  const isBusy = loading || query.loading;
  const effectiveError = error ?? queryError;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title="Analytics"
        subtitle="Cross-module executive indicators"
        leftSlot={<DrawerMenuButton />}
        style={styles.header}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        testID="analytics-scroll"
      >
        <Card padding="lg" testID="analytics-intro">
          <AppText variant="overline" color={textColors.secondary}>
            Ministry of Mines, Ethiopia
          </AppText>
          <AppText variant="heading" color={textColors.primary}>
            Executive analytics
          </AppText>
          <AppText variant="bodySmall" color={textColors.secondary}>
            Licence, revenue and reporting comparisons by period and scope.
          </AppText>
          <View style={styles.badgeRow}>
            <DataSourceBadge source={query.source} testID="analytics-data-source" />
          </View>
        </Card>

        <View style={styles.filters} testID="analytics-filters">
          <AppText variant="overline" color={textColors.secondary}>
            Reporting period
          </AppText>
          <View style={styles.chipRow}>
            {PERIOD_OPTIONS.map((option) => (
              <Chip
                key={option.value}
                label={option.label}
                selected={period === option.value}
                onPress={() => setPeriod(option.value)}
                testID={`analytics-period-${option.value}`}
              />
            ))}
          </View>
          <AppText variant="overline" color={textColors.secondary}>
            Scope
          </AppText>
          <View style={styles.chipRow}>
            {SCOPE_OPTIONS.map((option) => (
              <Chip
                key={option.value}
                label={option.label}
                selected={scope === option.value}
                onPress={() => setScope(option.value)}
                testID={`analytics-scope-${option.value}`}
              />
            ))}
          </View>
        </View>

        {isBusy ? (
          <LoadingState message="Loading analytics…" skeletonLines={5} testID="analytics-loading" />
        ) : effectiveError ? (
          <ErrorState
            title="Analytics unavailable"
            message={effectiveError}
            onRetry={onRetry ?? query.retry}
            testID="analytics-error"
          />
        ) : query.data ? (
          <>
            <AnalyticsOverview snapshot={query.data} />
            <LicenceAnalyticsSection snapshot={query.data} />
            <RevenueAnalyticsSection snapshot={query.data} />
            <ComplianceAnalyticsSection snapshot={query.data} />
            <RegionalPerformanceSection snapshot={query.data} />
            <AppText variant="caption" color={textColors.tertiary} style={styles.footer}>
              {query.data.dataNotice}
            </AppText>
          </>
        ) : null}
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
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    gap: layout.sectionGap,
    paddingBottom: spacing.giant,
  },
  badgeRow: {
    marginTop: spacing.sm,
  },
  filters: {
    gap: spacing.xs,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  footer: {
    marginTop: spacing.sm,
  },
});
