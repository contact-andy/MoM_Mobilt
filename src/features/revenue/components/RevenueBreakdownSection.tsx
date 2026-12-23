import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ChartCard } from '@/components/charts/ChartCard';
import { ChartLegend } from '@/components/charts/ChartLegend';
import { AppText } from '@/components/ui/AppText';
import { SegmentedTabs, type SegmentedTab } from '@/components/ui/SegmentedTabs';
import { chart, text as textColors } from '@/constants/theme/colors';
import { radii } from '@/constants/theme/radii';
import { spacing } from '@/constants/theme/spacing';
import type { Tone } from '@/types/ui';

import { formatEtb, formatPercent } from '../format';
import type { RevenueSnapshot } from '../types';

type BreakdownDimension = 'category' | 'region' | 'mineral' | 'licenceType';

const DIMENSIONS: readonly SegmentedTab<BreakdownDimension>[] = [
  { value: 'category', label: 'Category' },
  { value: 'region', label: 'Region' },
  { value: 'mineral', label: 'Mineral' },
  { value: 'licenceType', label: 'Licence type' },
];

const DIMENSION_TITLES: Record<BreakdownDimension, string> = {
  category: 'Collected by revenue category',
  region: 'Collected by region',
  mineral: 'Collected by mineral',
  licenceType: 'Collected by licence type',
};

export interface RevenueBreakdownSectionProps {
  readonly snapshot: RevenueSnapshot;
}

/** Breakdown of collected revenue across four supported dimensions. */
export function RevenueBreakdownSection({ snapshot }: RevenueBreakdownSectionProps) {
  const [dimension, setDimension] = useState<BreakdownDimension>('category');

  const rows =
    dimension === 'category'
      ? snapshot.byCategory.map((item) => ({
          key: item.key,
          label: item.label,
          amount: item.amount,
          tone: item.tone,
        }))
      : (dimension === 'region'
          ? snapshot.byRegion
          : dimension === 'mineral'
            ? snapshot.byMineral
            : snapshot.byLicenceType
        ).map((item, index) => ({
          key: item.name,
          label: item.name,
          amount: item.amount,
          tone: (['gold', 'info', 'warning', 'neutral'] as const)[index % 4] as Tone,
        }));

  const total = snapshot.collected;
  const legendItems = rows.map((row) => ({
    label: row.label,
    color:
      row.tone === 'gold'
        ? chart.series[0]
        : row.tone === 'info'
          ? chart.series[1]
          : row.tone === 'warning'
            ? chart.series[2]
            : chart.series[3],
    value: `${formatEtb(row.amount)} (${formatPercent(row.amount, total)})`,
    shape: 'bar' as const,
  }));
  const colorOf = (tone: Tone) =>
    tone === 'gold'
      ? chart.series[0]
      : tone === 'info'
        ? chart.series[1]
        : tone === 'warning'
          ? chart.series[2]
          : chart.series[3];

  return (
    <View style={styles.stack} testID="revenue-breakdown-section">
      <SegmentedTabs
        tabs={DIMENSIONS}
        value={dimension}
        onChange={setDimension}
        accessibilityLabel="Revenue breakdown dimension"
        testID="revenue-breakdown-tabs"
      />
      <ChartCard
        title={DIMENSION_TITLES[dimension]}
        subtitle="Collected revenue only (ETB) · illustrative"
        legend={total > 0 ? <ChartLegend items={legendItems} /> : undefined}
        summary={
          total > 0
            ? `Total collected ${formatEtb(total)}. ${rows
                .map((row) => `${row.label} ${formatPercent(row.amount, total)}`)
                .join(', ')}.`
            : undefined
        }
        overlay={total === 0 ? 'empty' : undefined}
        overlayMessage="No collected revenue for this period."
        height={total === 0 ? 120 : 190}
        testID="revenue-breakdown-card"
      >
        {total > 0 ? (
          <View style={styles.body}>
            <View
              style={styles.bar}
              accessible
              accessibilityLabel={`${DIMENSION_TITLES[dimension]} proportions`}
              accessibilityRole="image"
            >
              {rows.map((row, index) => (
                <View
                  key={row.key}
                  style={[
                    styles.segment,
                    {
                      width: `${(row.amount / total) * 100}%`,
                      backgroundColor: colorOf(row.tone),
                      borderTopRightRadius: index === rows.length - 1 ? radii.pill : 0,
                      borderBottomRightRadius: index === rows.length - 1 ? radii.pill : 0,
                    },
                  ]}
                />
              ))}
            </View>
            <View style={styles.rows}>
              {rows.map((row) => (
                <View key={row.key} style={styles.row}>
                  <View style={[styles.dot, { backgroundColor: colorOf(row.tone) }]} />
                  <AppText variant="bodySmall" color={textColors.secondary} style={styles.rowLabel}>
                    {row.label}
                  </AppText>
                  <AppText variant="label" color={textColors.primary}>
                    {formatEtb(row.amount)}
                  </AppText>
                </View>
              ))}
            </View>
          </View>
        ) : null}
      </ChartCard>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: spacing.md,
  },
  body: {
    gap: spacing.sm,
  },
  bar: {
    flexDirection: 'row',
    height: 14,
    borderRadius: radii.pill,
    overflow: 'hidden',
  },
  segment: {
    height: '100%',
  },
  rows: {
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
