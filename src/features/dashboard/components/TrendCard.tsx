import { StyleSheet, View } from 'react-native';

import { ChartCard } from '@/components/charts/ChartCard';
import { ChartLegend } from '@/components/charts/ChartLegend';
import { AppText } from '@/components/ui/AppText';
import { border, chart, surface, text as textColors } from '@/constants/theme/colors';
import { radii } from '@/constants/theme/radii';
import { spacing } from '@/constants/theme/spacing';

import { formatCount, formatEtb } from '../format';
import type { TrendPoint } from '../types';

export interface TrendCardProps {
  readonly trend: readonly TrendPoint[];
  readonly periodLabel: string;
}

/**
 * Simple in-house trend visualization (no chart library).
 *
 * Shows licence and report counts as paired bars per period and lists revenue values.
 * This keeps the chart dependency decision deferred (Q3/Q17) while giving executives a
 * readable trend. Values are also exposed as text for accessibility.
 */
export function TrendCard({ trend, periodLabel }: TrendCardProps) {
  const maxCount = Math.max(1, ...trend.flatMap((p) => [p.licences, p.reports]));

  const legendItems = [
    { label: 'Licences', color: chart.series[0], shape: 'bar' as const },
    { label: 'Reports', color: chart.series[1], shape: 'bar' as const },
  ];

  const latest = trend[trend.length - 1];
  const summary = latest
    ? `Latest point (${latest.label}): ${formatCount(latest.licences)} licences, ${formatCount(latest.reports)} reports, ${formatEtb(latest.revenue)} revenue.`
    : 'No trend data.';

  return (
    <ChartCard
      title="Performance trend"
      subtitle={`Last ${trend.length} periods · ending ${periodLabel}`}
      legend={<ChartLegend items={legendItems} accessibilityLabel="Trend legend" />}
      summary={summary}
      testID="dashboard-trend"
      height={220}
    >
      <View style={styles.chart} accessibilityLabel="Licence and report trend by period">
        {trend.map((point) => (
          <View key={point.label} style={styles.group}>
            <View style={styles.bars}>
              <View
                style={[
                  styles.bar,
                  {
                    height: `${(point.licences / maxCount) * 100}%`,
                    backgroundColor: chart.series[0],
                  },
                ]}
                accessible
                accessibilityLabel={`${point.label} licences ${formatCount(point.licences)}`}
              />
              <View
                style={[
                  styles.bar,
                  {
                    height: `${(point.reports / maxCount) * 100}%`,
                    backgroundColor: chart.series[1],
                  },
                ]}
                accessible
                accessibilityLabel={`${point.label} reports ${formatCount(point.reports)}`}
              />
            </View>
            <AppText variant="caption" color={textColors.secondary} numberOfLines={1}>
              {point.label}
            </AppText>
          </View>
        ))}
      </View>
      {latest ? (
        <View style={styles.footer}>
          <AppText variant="caption" color={textColors.secondary}>
            Revenue ({latest.label}):{' '}
            <AppText variant="label" color={textColors.primary}>
              {formatEtb(latest.revenue)}
            </AppText>
          </AppText>
        </View>
      ) : null}
    </ChartCard>
  );
}

const styles = StyleSheet.create({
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
  bars: {
    height: 150,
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
  footer: {
    marginTop: spacing.sm,
  },
});
