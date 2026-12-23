import { StyleSheet, View, useWindowDimensions } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { MetricCard } from '@/components/ui/MetricCard';
import { border, text as textColors } from '@/constants/theme/colors';
import { spacing } from '@/constants/theme/spacing';

import { formatDelta, formatUnit } from '../format';
import type { AnalyticsSnapshot } from '../types';

export interface AnalyticsOverviewProps {
  readonly snapshot: AnalyticsSnapshot;
}

/** Executive KPI grid plus the period-over-period comparison. */
export function AnalyticsOverview({ snapshot }: AnalyticsOverviewProps) {
  const { width } = useWindowDimensions();
  const compact = width < 360;
  const itemWidth = compact ? '100%' : '48.3%';

  return (
    <View style={styles.stack} testID="analytics-overview">
      <View style={styles.grid}>
        {snapshot.metrics.map((metric) => (
          <View key={metric.id} style={[styles.item, { width: itemWidth }]}>
            <MetricCard
              label={metric.label}
              value={formatUnit(metric.value, metric.unit)}
              {...(metric.deltaPercent === null
                ? {}
                : {
                    delta: `${Math.abs(metric.deltaPercent).toFixed(1)}%`,
                    deltaDirection: metric.deltaPercent >= 0 ? ('up' as const) : ('down' as const),
                  })}
              caption={metric.caption}
              icon={metric.icon}
              iconTone={metric.tone}
              size={compact ? 'compact' : 'regular'}
              testID={`analytics-metric-${metric.id}`}
            />
          </View>
        ))}
      </View>

      <Card padding="md" testID="analytics-comparison">
        <AppText variant="sectionTitle" color={textColors.primary}>
          Period comparison
        </AppText>
        <AppText variant="caption" color={textColors.secondary} style={styles.subtitle}>
          {snapshot.comparisonLabel}
        </AppText>
        {snapshot.comparison.length === 0 ? (
          <AppText variant="bodySmall" color={textColors.secondary}>
            This is the earliest illustrative period, so there is nothing to compare against yet.
          </AppText>
        ) : (
          snapshot.comparison.map((row) => (
            <View
              key={row.id}
              style={styles.comparisonRow}
              testID={`analytics-comparison-${row.id}`}
            >
              <AppText variant="bodySmall" color={textColors.secondary} style={styles.rowLabel}>
                {row.label}
              </AppText>
              <View style={styles.rowValues}>
                <AppText variant="label" color={textColors.primary}>
                  {formatUnit(row.current, row.unit)}
                </AppText>
                <AppText variant="caption" color={textColors.tertiary}>
                  was {formatUnit(row.previous, row.unit)}
                </AppText>
                <AppText
                  variant="caption"
                  color={row.deltaPercent === null ? textColors.tertiary : textColors.secondary}
                >
                  {formatDelta(row.deltaPercent)}
                </AppText>
              </View>
            </View>
          ))
        )}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  item: {
    minWidth: 0,
  },
  subtitle: {
    marginBottom: spacing.sm,
  },
  comparisonRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingVertical: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: border.default,
  },
  rowLabel: {
    flex: 1,
  },
  rowValues: {
    alignItems: 'flex-end',
  },
});
