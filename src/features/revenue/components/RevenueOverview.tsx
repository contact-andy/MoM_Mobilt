import { StyleSheet, View, useWindowDimensions } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { MetricCard } from '@/components/ui/MetricCard';
import { text as textColors } from '@/constants/theme/colors';
import { spacing } from '@/constants/theme/spacing';

import { formatDeltaPercent, formatEtb, formatRate } from '../format';
import type { RevenueSnapshot } from '../types';

export interface RevenueOverviewProps {
  readonly snapshot: RevenueSnapshot;
  readonly periodLabel: string;
}

/** Collection overview: collected revenue is always separated from outstanding amounts. */
export function RevenueOverview({ snapshot, periodLabel }: RevenueOverviewProps) {
  const { width } = useWindowDimensions();
  const compact = width < 360;
  const itemWidth = compact ? '100%' : '48.3%';
  const size = compact ? 'compact' : 'regular';

  const deltaDirection =
    snapshot.deltaPercent === null
      ? 'flat'
      : snapshot.deltaPercent > 0
        ? 'up'
        : snapshot.deltaPercent < 0
          ? 'down'
          : 'flat';

  return (
    <View style={styles.grid} testID="revenue-overview">
      <View style={[styles.item, { width: itemWidth }]}>
        <MetricCard
          label={`Collected · ${periodLabel}`}
          value={formatEtb(snapshot.collected)}
          delta={
            snapshot.deltaPercent === null ? undefined : formatDeltaPercent(snapshot.deltaPercent)
          }
          deltaDirection={deltaDirection}
          caption={
            snapshot.previousCollected === null
              ? 'First period in mock dataset'
              : `vs ${formatEtb(snapshot.previousCollected)} previous period`
          }
          icon="cash-outline"
          iconTone="gold"
          size={size}
          testID="revenue-period-collected"
        />
      </View>

      <View style={[styles.item, { width: itemWidth }]}>
        <MetricCard
          label={`Outstanding · ${periodLabel}`}
          value={formatEtb(snapshot.outstanding)}
          caption="Unpaid assessed revenue (not collected)"
          icon="alert-circle-outline"
          iconTone="warning"
          size={size}
          testID="revenue-outstanding"
        />
      </View>

      <View style={[styles.item, { width: itemWidth }]}>
        <MetricCard
          label="Total collected"
          value={formatEtb(snapshot.cumulativeCollected)}
          caption="Across all illustrative periods"
          icon="trending-up-outline"
          iconTone="success"
          size={size}
          testID="revenue-total-collected"
        />
      </View>

      <View style={[styles.item, { width: itemWidth }]}>
        <MetricCard
          label="Collection rate"
          value={formatRate(snapshot.collectionRate)}
          caption={`Collected of ${formatEtb(snapshot.collected + snapshot.outstanding)} assessed`}
          icon="pie-chart-outline"
          iconTone="info"
          size={size}
          testID="revenue-collection-rate"
        />
      </View>

      <Card padding="md" style={styles.summary} testID="revenue-collection-summary">
        <AppText variant="label" color={textColors.primary}>
          Collection summary
        </AppText>
        <AppText variant="bodySmall" color={textColors.secondary}>
          {formatEtb(snapshot.collected)} collected and {formatEtb(snapshot.outstanding)}{' '}
          outstanding in {periodLabel}. Outstanding amounts are separate from collected revenue and
          are not available for payment in this read-only view.
        </AppText>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  item: {
    minWidth: 0,
  },
  summary: {
    width: '100%',
    gap: spacing.xs,
  },
});
