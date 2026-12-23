import { StyleSheet, View } from 'react-native';

import { ChartCard } from '@/components/charts/ChartCard';
import { ChartLegend } from '@/components/charts/ChartLegend';
import { AppText } from '@/components/ui/AppText';
import { border, text as textColors } from '@/constants/theme/colors';
import { radii } from '@/constants/theme/radii';
import { spacing } from '@/constants/theme/spacing';
import { tonePalettes } from '@/constants/theme/tones';

import { formatCount, formatPercent } from '../format';
import type { LicenceSummary } from '../types';

export interface LicenceStatusCardProps {
  readonly summary: LicenceSummary;
  readonly onViewAll?: () => void;
}

/** Licence status distribution (active / expired / suspended). */
export function LicenceStatusCard({ summary, onViewAll }: LicenceStatusCardProps) {
  const legendItems = summary.slices.map((slice) => ({
    label: slice.label,
    color: tonePalettes[slice.tone].base,
    value: `${formatCount(slice.count)} (${formatPercent(slice.count, summary.total)})`,
    shape: 'dot' as const,
  }));

  return (
    <ChartCard
      title="Licence status"
      subtitle="Distribution by current status"
      actionLabel="View all"
      onActionPress={onViewAll}
      legend={<ChartLegend items={legendItems} accessibilityLabel="Licence status legend" />}
      summary={`Total ${formatCount(summary.total)} licences: ${summary.slices
        .map((s) => `${formatCount(s.count)} ${s.label.toLowerCase()}`)
        .join(', ')}.`}
      testID="dashboard-licence-status"
    >
      <View style={styles.rows} accessibilityLabel="Licence status bars">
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
                accessibilityLabel={`${slice.label} licences`}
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
