import { StyleSheet, View } from 'react-native';

import { ChartCard } from '@/components/charts/ChartCard';
import { ChartLegend } from '@/components/charts/ChartLegend';
import { AppText } from '@/components/ui/AppText';
import { chart, text as textColors } from '@/constants/theme/colors';
import { radii } from '@/constants/theme/radii';
import { spacing } from '@/constants/theme/spacing';
import { tonePalettes } from '@/constants/theme/tones';

import { formatRate } from '../format';
import type { AnalyticsSnapshot } from '../types';

export interface LicenceAnalyticsSectionProps {
  readonly snapshot: AnalyticsSnapshot;
}

/** Licence distribution, type mix and monitored-licence trend. */
export function LicenceAnalyticsSection({ snapshot }: LicenceAnalyticsSectionProps) {
  const total = snapshot.licenceDistribution.reduce((sum, slice) => sum + slice.count, 0);
  const maxType = Math.max(1, ...snapshot.licenceTypeDistribution.map((slice) => slice.count));
  const maxTrend = Math.max(1, ...snapshot.licenceTrend.map((point) => point.value));

  return (
    <View style={styles.stack} testID="analytics-licences">
      <ChartCard
        title="Licence distribution"
        subtitle={`${snapshot.scopeLabel} · by status`}
        legend={
          <ChartLegend
            items={snapshot.licenceDistribution.map((slice) => ({
              label: slice.status,
              color: tonePalettes[slice.tone].base,
              value: `${slice.count} (${formatRate(slice.share)})`,
              shape: 'bar' as const,
            }))}
            accessibilityLabel="Licence status legend"
          />
        }
        summary={snapshot.licenceDistribution
          .map((slice) => `${slice.status}: ${slice.count}`)
          .join(', ')}
        overlay={total === 0 ? 'empty' : undefined}
        overlayMessage="No licences in this scope."
        height={160}
        testID="analytics-licence-distribution"
      >
        {total > 0 ? (
          <View style={styles.distribution}>
            <View
              style={styles.stackedBar}
              accessible
              accessibilityRole="image"
              accessibilityLabel="Licence status proportions"
            >
              {snapshot.licenceDistribution.map((slice) =>
                slice.count === 0 ? null : (
                  <View
                    key={slice.status}
                    style={[
                      styles.segment,
                      {
                        width: `${(slice.count / total) * 100}%`,
                        backgroundColor: tonePalettes[slice.tone].base,
                      },
                    ]}
                  />
                ),
              )}
            </View>
            {snapshot.licenceDistribution.map((slice) => (
              <View key={slice.status} style={styles.row}>
                <View style={[styles.dot, { backgroundColor: tonePalettes[slice.tone].base }]} />
                <AppText variant="bodySmall" color={textColors.secondary} style={styles.rowLabel}>
                  {slice.status}
                </AppText>
                <AppText variant="label" color={textColors.primary}>
                  {slice.count}
                </AppText>
              </View>
            ))}
          </View>
        ) : null}
      </ChartCard>

      <ChartCard
        title="Licence mix by type"
        subtitle={`${snapshot.scopeLabel} · all monitored licences`}
        summary={snapshot.licenceTypeDistribution
          .map((slice) => `${slice.type}: ${slice.count}`)
          .join(', ')}
        overlay={total === 0 ? 'empty' : undefined}
        overlayMessage="No licences in this scope."
        height={150}
        testID="analytics-licence-types"
      >
        <View style={styles.bars}>
          {snapshot.licenceTypeDistribution.map((slice) => (
            <View key={slice.type} style={styles.barRow}>
              <AppText variant="caption" color={textColors.secondary} style={styles.barLabel}>
                {slice.type}
              </AppText>
              <View style={styles.track}>
                <View
                  style={[
                    styles.fill,
                    {
                      width: `${(slice.count / maxType) * 100}%`,
                      backgroundColor: chart.series[0],
                    },
                  ]}
                  accessible
                  accessibilityLabel={`${slice.type}: ${slice.count} licences`}
                />
              </View>
              <AppText variant="label" color={textColors.primary} style={styles.barValue}>
                {slice.count}
              </AppText>
            </View>
          ))}
        </View>
      </ChartCard>

      <ChartCard
        title="Licence trend"
        subtitle={`Monitored licences by period · ending ${snapshot.periodLabel}`}
        summary={snapshot.licenceTrend.map((point) => `${point.label}: ${point.value}`).join('; ')}
        overlay={snapshot.licenceTrend.length === 0 ? 'empty' : undefined}
        overlayMessage="No licence trend data available."
        height={170}
        testID="analytics-licence-trend"
      >
        <View style={styles.trend} accessibilityLabel="Licence trend by period">
          {snapshot.licenceTrend.map((point) => (
            <View key={point.label} style={styles.trendGroup}>
              <View style={styles.trendPlot}>
                <View
                  style={[
                    styles.trendBar,
                    {
                      height: `${(point.value / maxTrend) * 100}%`,
                      backgroundColor: chart.series[0],
                    },
                  ]}
                  accessible
                  accessibilityLabel={`${point.label}: ${point.value} licences`}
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
  distribution: {
    gap: spacing.sm,
  },
  stackedBar: {
    flexDirection: 'row',
    height: 14,
    borderRadius: radii.pill,
    overflow: 'hidden',
  },
  segment: {
    height: '100%',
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
  bars: {
    gap: spacing.md,
  },
  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  barLabel: {
    width: 120,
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
    borderRadius: radii.pill,
  },
  barValue: {
    width: 36,
    textAlign: 'right',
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
    height: 110,
    width: '100%',
    justifyContent: 'flex-end',
    backgroundColor: chart.grid,
    borderRadius: radii.sm,
    paddingHorizontal: 4,
    paddingTop: spacing.xs,
  },
  trendBar: {
    width: '100%',
    minHeight: 2,
    borderTopLeftRadius: radii.xs,
    borderTopRightRadius: radii.xs,
  },
});
