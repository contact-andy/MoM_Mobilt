import { StyleSheet, View } from 'react-native';

import { ChartCard } from '@/components/charts/ChartCard';
import { ChartLegend } from '@/components/charts/ChartLegend';
import { AppText } from '@/components/ui/AppText';
import { border, text as textColors } from '@/constants/theme/colors';
import { radii } from '@/constants/theme/radii';
import { spacing } from '@/constants/theme/spacing';
import { tonePalettes } from '@/constants/theme/tones';

import { formatCount, formatPercent } from '../format';
import type { ReportSummary } from '../types';

export interface ReportStatusCardProps {
  readonly summary: ReportSummary;
  readonly onViewAll?: () => void;
}

/**
 * Report status distribution. Replaces the out-of-scope "Application Status" mockup card
 * (decision Q1): the mobile app monitors reporting/compliance, not application processing.
 */
export function ReportStatusCard({ summary, onViewAll }: ReportStatusCardProps) {
  const legendItems = summary.slices.map((slice) => ({
    label: slice.label,
    color: tonePalettes[slice.tone].base,
    value: `${formatCount(slice.count)} (${formatPercent(slice.count, summary.total)})`,
    shape: 'dot' as const,
  }));

  return (
    <ChartCard
      title="Report status"
      subtitle="Compliance reporting for the selected period"
      actionLabel="View all"
      onActionPress={onViewAll}
      legend={<ChartLegend items={legendItems} accessibilityLabel="Report status legend" />}
      summary={`Total ${formatCount(summary.total)} report obligations: ${summary.slices
        .map((s) => `${formatCount(s.count)} ${s.label.toLowerCase()}`)
        .join(', ')}.`}
      testID="dashboard-report-status"
    >
      <View style={styles.rows}>
        {summary.slices.map((slice) => {
          const pct = summary.total === 0 ? 0 : (slice.count / summary.total) * 100;
          return (
            <View key={slice.key} style={styles.row}>
              <View style={styles.rowHeader}>
                <AppText variant="bodySmall" color={textColors.secondary}>
                  {slice.label}
                </AppText>
                <AppText variant="label" color={textColors.primary}>
                  {formatCount(slice.count)}
                </AppText>
              </View>
              <View
                style={styles.track}
                accessible
                accessibilityRole="progressbar"
                accessibilityLabel={`${slice.label} reports`}
                accessibilityValue={{
                  min: 0,
                  max: summary.total,
                  now: slice.count,
                  text: formatPercent(slice.count, summary.total),
                }}
              >
                <View
                  style={[
                    styles.fill,
                    { width: `${pct}%`, backgroundColor: tonePalettes[slice.tone].base },
                  ]}
                />
              </View>
            </View>
          );
        })}
      </View>
    </ChartCard>
  );
}

const styles = StyleSheet.create({
  rows: {
    gap: spacing.md,
  },
  row: {
    gap: spacing.xs,
  },
  rowHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  track: {
    height: spacing.sm,
    borderRadius: radii.pill,
    backgroundColor: border.default,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: radii.pill,
  },
});
