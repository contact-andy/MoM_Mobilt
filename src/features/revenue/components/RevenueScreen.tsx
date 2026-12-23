import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DrawerMenuButton } from '@/components/navigation';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { LoadingState, ErrorState } from '@/components/ui/state/StateViews';
import { surface, text as textColors } from '@/constants/theme/colors';
import { layout, spacing } from '@/constants/theme/spacing';
import { PERIOD_OPTIONS } from '@/features/dashboard/mock';

import { periodLabel } from '../format';
import { DEFAULT_REVENUE_PERIOD } from '../mock';
import { useRevenueSnapshot } from '../service';
import type { RevenuePeriod } from '../types';

import { RevenueBreakdownSection } from './RevenueBreakdownSection';
import { RevenueOverview } from './RevenueOverview';
import { RevenueTransactionsSection } from './RevenueTransactionsSection';
import { RevenueTrendSection } from './RevenueTrendSection';

export interface RevenueScreenProps {
  readonly onSelectTransaction: (reference: string) => void;
  readonly loading?: boolean;
  readonly error?: string | null;
  readonly onRetry?: () => void;
}

/** Read-only executive revenue monitoring screen. All figures are illustrative. */
export function RevenueScreen({
  onSelectTransaction,
  loading = false,
  error = null,
  onRetry,
}: RevenueScreenProps) {
  const [period, setPeriod] = useState<RevenuePeriod>(DEFAULT_REVENUE_PERIOD);
  const [showPeriod, setShowPeriod] = useState(false);
  const { data: snapshot } = useRevenueSnapshot(period);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title="Revenue"
        subtitle="Monitoring · illustrative data"
        leftSlot={<DrawerMenuButton />}
        style={styles.header}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        testID="revenue-scroll"
      >
        <Card padding="lg" testID="revenue-period-card">
          <AppText variant="overline" color={textColors.secondary}>
            Ministry of Mines, Ethiopia
          </AppText>
          <AppText variant="heading" color={textColors.primary}>
            Revenue overview
          </AppText>
          <AppText variant="bodySmall" color={textColors.secondary}>
            Illustrative ETB figures · Not official Ministry financial records
          </AppText>

          <View style={styles.filters}>
            <Chip
              label={`Period: ${periodLabel(period)}`}
              icon="calendar-outline"
              showChevron
              selected={showPeriod}
              onPress={() => setShowPeriod((v) => !v)}
              accessibilityHint="Shows reporting period options"
              testID="revenue-period-chip"
            />
          </View>

          {showPeriod ? (
            <View style={styles.optionRow} testID="revenue-period-options">
              {PERIOD_OPTIONS.map((option) => (
                <Chip
                  key={option.value}
                  label={option.label}
                  selected={option.value === period}
                  onPress={() => {
                    setPeriod(option.value);
                    setShowPeriod(false);
                  }}
                  accessibilityHint={`Set period to ${option.label}`}
                  testID={`revenue-period-${option.value}`}
                />
              ))}
            </View>
          ) : null}
        </Card>

        {loading ? (
          <LoadingState message="Loading revenue…" skeletonLines={5} testID="revenue-loading" />
        ) : error ? (
          <ErrorState
            title="Revenue unavailable"
            message={error}
            onRetry={onRetry}
            testID="revenue-error"
          />
        ) : !snapshot ? (
          <LoadingState message="Loading revenue…" skeletonLines={5} testID="revenue-loading" />
        ) : (
          <>
            <RevenueOverview snapshot={snapshot} periodLabel={periodLabel(period)} />
            <RevenueBreakdownSection snapshot={snapshot} />
            <RevenueTrendSection snapshot={snapshot} />
            <RevenueTransactionsSection
              transactions={snapshot.transactions}
              onSelectTransaction={onSelectTransaction}
            />
            <AppText variant="caption" color={textColors.tertiary} style={styles.footer}>
              Figures shown are illustrative mock data for product development and review only. This
              module is read-only and does not process payments.
            </AppText>
          </>
        )}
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
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  optionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  footer: {
    marginTop: spacing.sm,
  },
});
