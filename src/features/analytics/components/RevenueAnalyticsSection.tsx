import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ChartCard } from '@/components/charts/ChartCard';
import { ChartLegend } from '@/components/charts/ChartLegend';
import { AppText } from '@/components/ui/AppText';
import { SegmentedTabs } from '@/components/ui/SegmentedTabs';
import { chart, text as textColors } from '@/constants/theme/colors';
import { radii } from '@/constants/theme/radii';
import { spacing } from '@/constants/theme/spacing';

import { formatEtb, formatRate } from '../format';
import type { AnalyticsSnapshot, NamedShare } from '../types';

type BreakdownDimension = 'category' | 'region' | 'mineral';

const DIMENSIONS: readonly { value: BreakdownDimension; label: string }[] = [
  { value: 'category', label: 'Category' },
  { value: 'region', label: 'Region' },
  { value: 'mineral', label: 'Mineral' },
];

export interface RevenueAnalyticsSectionProps {
  readonly snapshot: AnalyticsSnapshot;
}

/** Revenue trend plus a compact share breakdown across the three dimensions. */
export function RevenueAnalyticsSection({ snapshot }: RevenueAnalyticsSectionProps) {
  const [dimension, setDimension] = useState<BreakdownDimension>('category');
  const maxCollected = Math.max(1, ...snapshot.revenueTrend.map((point) => point.collected));
  const maxOutstanding = Math.max(1, ...snapshot.revenueTrend.map((point) => point.outstanding));
  const maxTrend = Math.max(maxCollected, maxOutstanding);

  const breakdown: readonly NamedShare[] =
    dimension === 'category'
      ? snapshot.revenueByCategory
      : dimension === 'region'
        ? snapshot.revenueByRegion
        : snapshot.revenueByMineral;
  const breakdownTotal = breakdown.reduce((sum, item) => sum + item.amount, 0);

  return (
    <View style={styles.stack} testID="analytics-revenue">
      <ChartCard
        title="Revenue collection trend"
        subtitle={`${snapshot.scopeLabel} · collected vs outstanding by period`}
        legend={
          <ChartLegend
            items={[
              { label: 'Collected', color: chart.series[0], shape: 'bar' },
              { label: 'Outstanding', color: chart.series[2], shape: 'bar' },
            ]}
            accessibilityLabel="Revenue trend legend"
          />
        }
        summary={snapshot.revenueTrend
          .map(
            (point) =>
              `${point.label}: ${formatEtb(point.collected)} collected, ${formatEtb(
                point.outstanding,
              )} outstanding`,
          )
          .join('; ')}
        overlay={snapshot.revenueTrend.length === 0 ? 'empty' : undefined}
        overlayMessage="No revenue transactions in this scope."
        height={200}
        testID="analytics-revenue-trend"
      >
        <View style={styles.trend} accessibilityLabel="Revenue collected and outstanding by period">
          {snapshot.revenueTrend.map((point) => (
            <View key={point.period} style={styles.trendGroup}>
              <View style={styles.trendPlot}>
                <View
                  style={[
                    styles.trendBar,
                    {
                      height: `${(point.collected / maxTrend) * 100}%`,
                      backgroundColor: chart.series[0],
                    },
                  ]}
                  accessible
                  accessibilityLabel={`${point.label} collected ${formatEtb(point.collected)}`}
                />
                <View
                  style={[
                    styles.trendBar,
                    {
                      height: `${(point.outstanding / maxTrend) * 100}%`,
                      backgroundColor: chart.series[2],
                    },
                  ]}
                  accessible
                  accessibilityLabel={`${point.label} outstanding ${formatEtb(point.outstanding)}`}
                />
              </View>
              <AppText variant="caption" color={textColors.secondary} numberOfLines={1}>
                {point.label}
              </AppText>
              <AppText variant="overline" color={textColors.tertiary}>
                {formatRate(point.collectionRate)}
              </AppText>
            </View>
          ))}
        </View>
      </ChartCard>

      <ChartCard
        title="Revenue breakdown"
        subtitle={`${snapshot.periodLabel} · share of collected revenue`}
        summary={breakdown
          .map((item) => `${item.name}: ${formatEtb(item.amount)} (${formatRate(item.share)})`)
          .join('; ')}
        overlay={breakdown.length === 0 ? 'empty' : undefined}
        overlayMessage="No collected revenue for this period and scope."
        height={230}
        testID="analytics-revenue-breakdown"
      >
        <SegmentedTabs
          tabs={DIMENSIONS.map((item) => ({ value: item.value, label: item.label }))}
          value={dimension}
          onChange={setDimension}
          accessibilityLabel="Revenue breakdown dimension"
          testID="analytics-breakdown-tabs"
        />
        <View style={styles.breakdown}>
          {breakdown.map((item) => (
            <View key={item.name} style={styles.breakdownRow}>
              <AppText variant="caption" color={textColors.secondary} style={styles.breakdownLabel}>
                {item.name}
              </AppText>
              <View style={styles.track}>
                <View
                  style={[styles.fill, { width: `${item.share}%` }]}
                  accessible
                  accessibilityLabel={`${item.name}: ${formatEtb(item.amount)}, ${formatRate(
                    item.share,
                  )} of collected revenue`}
                />
              </View>
              <AppText variant="caption" color={textColors.primary} style={styles.share}>
                {formatRate(item.share)}
              </AppText>
            </View>
          ))}
        </View>
        <AppText variant="caption" color={textColors.tertiary} style={styles.total}>
          Total collected: {formatEtb(breakdownTotal)}
        </AppText>
      </ChartCard>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: spacing.md,
  },
  trend: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: chart.grid,
    paddingBottom: spacing.xs,
  },
  trendGroup: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
    minWidth: 0,
  },
  trendPlot: {
    height: 120,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 3,
    backgroundColor: chart.grid,
    borderRadius: radii.sm,
    paddingHorizontal: 2,
    paddingTop: spacing.xs,
  },
  trendBar: {
    width: '34%',
    minHeight: 2,
    borderTopLeftRadius: radii.xs,
    borderTopRightRadius: radii.xs,
  },
  breakdown: {
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  breakdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  breakdownLabel: {
    width: 96,
  },
  track: {
    flex: 1,
    height: 12,
    backgroundColor: chart.grid,
    borderRadius: radii.pill,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: chart.series[0],
    borderRadius: radii.pill,
  },
  share: {
    width: 48,
    textAlign: 'right',
  },
  total: {
    marginTop: spacing.sm,
  },
});
