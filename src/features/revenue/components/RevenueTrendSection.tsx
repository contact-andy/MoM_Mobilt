import { StyleSheet, View } from 'react-native';

import { ChartCard } from '@/components/charts/ChartCard';
import { ChartLegend } from '@/components/charts/ChartLegend';
import { AppText } from '@/components/ui/AppText';
import { border, chart, surface, text as textColors } from '@/constants/theme/colors';
import { radii } from '@/constants/theme/radii';
import { spacing } from '@/constants/theme/spacing';

import { formatEtb, periodLabel } from '../format';
import type { RevenueSnapshot } from '../types';

export interface RevenueTrendSectionProps {
  readonly snapshot: RevenueSnapshot;
}

/** Monthly collection trend and quarterly period comparison, both in ETB. */
export function RevenueTrendSection({ snapshot }: RevenueTrendSectionProps) {
  const maxMonthly = Math.max(1, ...snapshot.monthly.map((point) => point.amount));
  const maxQuarter = Math.max(
    1,
    ...snapshot.periodComparison.map((point) => point.collected + point.outstanding),
  );
  const monthlySummary =
    snapshot.monthly.length > 0
      ? `${periodLabel(snapshot.period)} collected revenue by month: ${snapshot.monthly
          .map((point) => `${point.label} ${formatEtb(point.amount)}`)
          .join(', ')}. Total ${formatEtb(snapshot.collected)}.`
      : 'No monthly collection records for this period.';

  return (
    <View style={styles.stack} testID="revenue-trend-section">
      <ChartCard
        title="Monthly collection trend"
        subtitle={`${periodLabel(snapshot.period)} · collected revenue (ETB)`}
        summary={snapshot.monthly.length > 0 ? monthlySummary : undefined}
        overlay={snapshot.monthly.length === 0 ? 'empty' : undefined}
        overlayMessage="No monthly collection records for this period."
        height={210}
        testID="revenue-monthly-trend"
      >
        <View style={styles.chart} accessibilityLabel="Monthly collected revenue">
          {snapshot.monthly.map((point) => (
            <View key={point.month} style={styles.group}>
              <View style={styles.plot}>
                <View
                  style={[
                    styles.bar,
                    {
                      height: `${(point.amount / maxMonthly) * 100}%`,
                      backgroundColor: chart.series[0],
                    },
                  ]}
                  accessible
                  accessibilityLabel={`${point.label} collected ${formatEtb(point.amount)}`}
                />
              </View>
              <AppText variant="caption" color={textColors.secondary}>
                {point.label}
              </AppText>
              <AppText variant="overline" color={textColors.secondary} numberOfLines={1}>
                {formatEtb(point.amount)}
              </AppText>
            </View>
          ))}
        </View>
      </ChartCard>

      <ChartCard
        title="Period comparison"
        subtitle="Collected vs outstanding by reporting period (ETB)"
        legend={
          <ChartLegend
            items={[
              { label: 'Collected', color: chart.series[0], shape: 'bar' },
              { label: 'Outstanding', color: chart.series[2], shape: 'bar' },
            ]}
            accessibilityLabel="Period comparison legend"
          />
        }
        summary={`Selected period ${periodLabel(snapshot.period)}: ${formatEtb(
          snapshot.collected,
        )} collected, ${formatEtb(snapshot.outstanding)} outstanding.`}
        height={200}
        testID="revenue-period-comparison"
      >
        <View style={styles.chart} accessibilityLabel="Revenue by reporting period">
          {snapshot.periodComparison.map((point) => (
            <View key={point.period} style={styles.group}>
              <View style={styles.plot}>
                <View
                  style={[
                    styles.bar,
                    {
                      height: `${(point.collected / maxQuarter) * 100}%`,
                      backgroundColor:
                        point.period === snapshot.period ? chart.series[0] : chart.series[1],
                    },
                  ]}
                  accessible
                  accessibilityLabel={`${point.label} collected ${formatEtb(point.collected)}`}
                />
                <View
                  style={[
                    styles.bar,
                    {
                      height: `${(point.outstanding / maxQuarter) * 100}%`,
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
            </View>
          ))}
        </View>
      </ChartCard>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: spacing.md,
  },
  chart: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: border.default,
    paddingBottom: spacing.xs,
  },
  group: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
    minWidth: 0,
  },
  plot: {
    height: 140,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 3,
    backgroundColor: surface.muted,
    borderRadius: radii.sm,
    paddingHorizontal: 2,
    paddingTop: spacing.xs,
  },
  bar: {
    width: '34%',
    minHeight: 2,
    borderTopLeftRadius: radii.xs,
    borderTopRightRadius: radii.xs,
  },
});
