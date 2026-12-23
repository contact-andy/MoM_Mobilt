import { StyleSheet, View } from 'react-native';

import { ChartCard } from '@/components/charts/ChartCard';
import { ChartLegend } from '@/components/charts/ChartLegend';
import { AppText } from '@/components/ui/AppText';
import { text as textColors } from '@/constants/theme/colors';
import { radii } from '@/constants/theme/radii';
import { spacing } from '@/constants/theme/spacing';
import { tonePalettes } from '@/constants/theme/tones';

import { formatEtb, formatPercent } from '../format';
import type { RevenueSummary } from '../types';

export interface RevenueBreakdownCardProps {
  readonly summary: RevenueSummary;
  readonly onViewAll?: () => void;
}

/** Revenue total and category breakdown. */
export function RevenueBreakdownCard({ summary, onViewAll }: RevenueBreakdownCardProps) {
  const legendItems = summary.categories.map((cat) => ({
    label: cat.label,
    color: tonePalettes[cat.tone].base,
    value: `${formatEtb(cat.amount)} (${formatPercent(cat.amount, summary.total)})`,
    shape: 'bar' as const,
  }));

  return (
    <ChartCard
      title="Revenue"
      subtitle="Collected by category"
      actionLabel="View all"
      onActionPress={onViewAll}
      legend={<ChartLegend items={legendItems} accessibilityLabel="Revenue category legend" />}
      summary={`Total revenue ${formatEtb(summary.total)}. ${summary.categories
        .map((c) => `${c.label} ${formatPercent(c.amount, summary.total)}`)
        .join(', ')}.`}
      testID="dashboard-revenue"
    >
      <View style={styles.body}>
        <AppText variant="caption" color={textColors.secondary}>
          Total collected
        </AppText>
        <AppText
          variant="kpiValue"
          color={textColors.primary}
          adjustsFontSizeToFit
          numberOfLines={1}
        >
          {formatEtb(summary.total)}
        </AppText>

        <View
          style={styles.bar}
          accessible
          accessibilityLabel="Revenue category proportions"
          accessibilityRole="image"
        >
          {summary.categories.map((cat, index) => {
            const pct = summary.total === 0 ? 0 : (cat.amount / summary.total) * 100;
            const isLast = index === summary.categories.length - 1;
            return (
              <View
                key={cat.key}
                style={[
                  styles.segment,
                  {
                    width: `${pct}%`,
                    backgroundColor: tonePalettes[cat.tone].base,
                    borderTopRightRadius: isLast ? radii.pill : 0,
                    borderBottomRightRadius: isLast ? radii.pill : 0,
                  },
                ]}
              />
            );
          })}
        </View>

        <View style={styles.rows}>
          {summary.categories.map((cat) => (
            <View key={cat.key} style={styles.row}>
              <View style={[styles.dot, { backgroundColor: tonePalettes[cat.tone].base }]} />
              <AppText variant="bodySmall" color={textColors.secondary} style={styles.rowLabel}>
                {cat.label}
              </AppText>
              <AppText variant="label" color={textColors.primary}>
                {formatEtb(cat.amount)}
              </AppText>
            </View>
          ))}
        </View>
      </View>
    </ChartCard>
  );
}

const styles = StyleSheet.create({
  body: {
    gap: spacing.sm,
  },
  bar: {
    flexDirection: 'row',
    height: 14,
    borderRadius: radii.pill,
    overflow: 'hidden',
    marginTop: spacing.xs,
  },
  segment: {
    height: '100%',
  },
  rows: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  dot: {
    width: spacing.sm,
    height: spacing.sm,
    borderRadius: radii.pill,
  },
  rowLabel: {
    flex: 1,
  },
});
