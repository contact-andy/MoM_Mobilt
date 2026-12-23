import { StyleSheet, View } from 'react-native';

import { ChartCard } from '@/components/charts/ChartCard';
import { ChartLegend } from '@/components/charts/ChartLegend';
import { AppText } from '@/components/ui/AppText';
import { chart, text as textColors } from '@/constants/theme/colors';
import { radii } from '@/constants/theme/radii';
import { spacing } from '@/constants/theme/spacing';

import { formatRate } from '../format';
import type { AnalyticsSnapshot } from '../types';

export interface ComplianceAnalyticsSectionProps {
  readonly snapshot: AnalyticsSnapshot;
}

/** Report submission, approval and overdue counts per reporting period. */
export function ComplianceAnalyticsSection({ snapshot }: ComplianceAnalyticsSectionProps) {
  const maxValue = Math.max(
    1,
    ...snapshot.complianceTrend.flatMap((point) => [
      point.submitted,
      point.approved,
      point.overdue,
    ]),
  );

  return (
    <ChartCard
      title="Report compliance trend"
      subtitle={`${snapshot.scopeLabel} · submitted, approved and overdue reports`}
      legend={
        <ChartLegend
          items={[
            { label: 'Submitted', color: chart.series[0], shape: 'bar' },
            { label: 'Approved', color: chart.series[1], shape: 'bar' },
            { label: 'Overdue', color: chart.series[2], shape: 'bar' },
          ]}
          accessibilityLabel="Report compliance legend"
        />
      }
      summary={snapshot.complianceTrend
        .map(
          (point) =>
            `${point.label}: ${point.submitted} submitted, ${point.approved} approved, ${
              point.overdue
            } overdue, ${formatRate(point.complianceRate)} compliant`,
        )
        .join('; ')}
      overlay={snapshot.complianceTrend.length === 0 ? 'empty' : undefined}
      overlayMessage="No reports in this scope."
      height={210}
      testID="analytics-compliance-trend"
    >
      <View style={styles.trend} accessibilityLabel="Report status by period">
        {snapshot.complianceTrend.map((point) => (
          <View key={point.period} style={styles.group}>
            <View style={styles.plot}>
              <View
                style={[
                  styles.bar,
                  {
                    height: `${(point.submitted / maxValue) * 100}%`,
                    backgroundColor: chart.series[0],
                  },
                ]}
                accessible
                accessibilityLabel={`${point.label} submitted ${point.submitted}`}
              />
              <View
                style={[
                  styles.bar,
                  {
                    height: `${(point.approved / maxValue) * 100}%`,
                    backgroundColor: chart.series[1],
                  },
                ]}
                accessible
                accessibilityLabel={`${point.label} approved ${point.approved}`}
              />
              <View
                style={[
                  styles.bar,
                  {
                    height: `${(point.overdue / maxValue) * 100}%`,
                    backgroundColor: chart.series[2],
                  },
                ]}
                accessible
                accessibilityLabel={`${point.label} overdue ${point.overdue}`}
              />
            </View>
            <AppText variant="caption" color={textColors.secondary} numberOfLines={1}>
              {point.label}
            </AppText>
            <AppText variant="overline" color={textColors.tertiary}>
              {formatRate(point.complianceRate)}
            </AppText>
          </View>
        ))}
      </View>
    </ChartCard>
  );
}

const styles = StyleSheet.create({
  trend: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: chart.grid,
    paddingBottom: spacing.xs,
  },
  group: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
    minWidth: 0,
  },
  plot: {
    height: 130,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 2,
    backgroundColor: chart.grid,
    borderRadius: radii.sm,
    paddingHorizontal: 2,
    paddingTop: spacing.xs,
  },
  bar: {
    width: '28%',
    minHeight: 2,
    borderTopLeftRadius: radii.xs,
    borderTopRightRadius: radii.xs,
  },
});
