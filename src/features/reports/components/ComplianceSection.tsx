import { StyleSheet, View } from 'react-native';

import { ChartCard } from '@/components/charts/ChartCard';
import { ChartLegend } from '@/components/charts/ChartLegend';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Divider } from '@/components/ui/Divider';
import { chart, text as textColors } from '@/constants/theme/colors';
import { radii } from '@/constants/theme/radii';
import { spacing } from '@/constants/theme/spacing';
import { tonePalettes } from '@/constants/theme/tones';

import { formatPercent, formatRate } from '../format';
import type { ComplianceSnapshot } from '../types';

export interface ComplianceSectionProps {
  readonly snapshot: ComplianceSnapshot;
  readonly onSelectReport: (reference: string) => void;
}

/** Status distribution, overdue summary, regional comparison and reporting trend. */
export function ComplianceSection({ snapshot, onSelectReport }: ComplianceSectionProps) {
  const maxRegional = Math.max(1, ...snapshot.regional.map((row) => row.complianceRate));
  const maxTrend = Math.max(1, ...snapshot.trend.map((point) => point.total));

  const legendItems = snapshot.statusDistribution.map((slice) => ({
    label: slice.status,
    color: tonePalettes[slice.tone].base,
    value: `${slice.count} (${formatPercent(slice.count, snapshot.total)})`,
    shape: 'bar' as const,
  }));

  return (
    <View style={styles.stack} testID="compliance-section">
      <ChartCard
        title="Report status distribution"
        subtitle="All illustrative reports"
        legend={<ChartLegend items={legendItems} accessibilityLabel="Report status legend" />}
        summary={`${snapshot.total} reports: ${snapshot.statusDistribution
          .map((slice) => `${slice.status} ${slice.count}`)
          .join(', ')}.`}
        overlay={snapshot.total === 0 ? 'empty' : undefined}
        overlayMessage="No reports in this dataset."
        height={170}
        testID="report-status-distribution"
      >
        {snapshot.total > 0 ? (
          <View style={styles.distributionBody}>
            <View
              style={styles.bar}
              accessible
              accessibilityLabel="Report status proportions"
              accessibilityRole="image"
            >
              {snapshot.statusDistribution.map((slice, index) =>
                slice.count === 0 ? null : (
                  <View
                    key={slice.status}
                    style={[
                      styles.segment,
                      {
                        width: `${(slice.count / snapshot.total) * 100}%`,
                        backgroundColor: tonePalettes[slice.tone].base,
                        borderTopRightRadius:
                          index === snapshot.statusDistribution.length - 1 ? radii.pill : 0,
                        borderBottomRightRadius:
                          index === snapshot.statusDistribution.length - 1 ? radii.pill : 0,
                      },
                    ]}
                  />
                ),
              )}
            </View>
            {snapshot.statusDistribution.map((slice) => (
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

      <Card padding="lg" testID="overdue-summary">
        <AppText variant="sectionTitle" color={textColors.primary}>
          Overdue report summary
        </AppText>
        <AppText variant="bodySmall" color={textColors.secondary}>
          {snapshot.overdueCount === 0
            ? 'No overdue reports in the illustrative dataset.'
            : `${snapshot.overdueCount} overdue reports — not yet submitted by their due date.`}
        </AppText>
        {snapshot.overdueReports.map((report) => (
          <View key={report.reference}>
            <Divider style={styles.divider} />
            <AppText
              variant="label"
              color={textColors.primary}
              accessible
              accessibilityRole="button"
              accessibilityHint={`Opens details for ${report.reference}`}
              onPress={() => onSelectReport(report.reference)}
              testID={`overdue-report-${report.reference}`}
            >
              {report.reference} · Due {report.dueDate} · {report.licenceNumber}
            </AppText>
          </View>
        ))}
      </Card>

      <ChartCard
        title="Regional compliance comparison"
        subtitle="On-time submitted share by region · illustrative"
        summary={snapshot.regional
          .map(
            (row) => `${row.region} ${formatRate(row.complianceRate)} (${row.onTime}/${row.total})`,
          )
          .join('; ')}
        overlay={snapshot.regional.length === 0 ? 'empty' : undefined}
        overlayMessage="No regional data available."
        height={220}
        testID="regional-compliance"
      >
        <View style={styles.regionChart} accessibilityLabel="Regional compliance rates">
          {snapshot.regional.map((row) => (
            <View key={row.region} style={styles.regionRow}>
              <AppText variant="caption" color={textColors.secondary} style={styles.regionName}>
                {row.region}
              </AppText>
              <View style={styles.regionTrack}>
                <View
                  style={[
                    styles.regionFill,
                    {
                      width: `${(row.complianceRate / maxRegional) * 100}%`,
                      backgroundColor: chart.series[0],
                    },
                  ]}
                  accessible
                  accessibilityLabel={`${row.region} compliance ${formatRate(
                    row.complianceRate,
                  )}, ${row.onTime} of ${row.total} reports on time`}
                />
              </View>
              <AppText variant="caption" color={textColors.primary} style={styles.regionValue}>
                {formatRate(row.complianceRate)}
              </AppText>
            </View>
          ))}
        </View>
      </ChartCard>

      <ChartCard
        title="Reporting trend"
        subtitle="On-time vs overdue by reporting period"
        legend={
          <ChartLegend
            items={[
              { label: 'On time', color: chart.series[0], shape: 'bar' },
              { label: 'Overdue', color: chart.series[2], shape: 'bar' },
            ]}
            accessibilityLabel="Reporting trend legend"
          />
        }
        summary={snapshot.trend
          .map((point) => `${point.label}: ${formatRate(point.complianceRate)} compliant`)
          .join('; ')}
        overlay={snapshot.trend.length === 0 ? 'empty' : undefined}
        overlayMessage="No reporting trend data available."
        height={200}
        testID="reporting-trend"
      >
        <View style={styles.trendChart} accessibilityLabel="Reporting trend by period">
          {snapshot.trend.map((point) => (
            <View key={point.period} style={styles.trendGroup}>
              <View style={styles.trendPlot}>
                <View
                  style={[
                    styles.trendBar,
                    {
                      height: `${(point.onTime / maxTrend) * 100}%`,
                      backgroundColor: chart.series[0],
                    },
                  ]}
                  accessible
                  accessibilityLabel={`${point.label} on time ${point.onTime}`}
                />
                <View
                  style={[
                    styles.trendBar,
                    {
                      height: `${(point.overdue / maxTrend) * 100}%`,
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
              <AppText variant="overline" color={textColors.secondary}>
                {formatRate(point.complianceRate)}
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
  distributionBody: {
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
  divider: {
    marginVertical: spacing.xs,
  },
  regionChart: {
    gap: spacing.md,
  },
  regionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  regionName: {
    width: 72,
  },
  regionTrack: {
    flex: 1,
    height: 14,
    backgroundColor: chart.grid,
    borderRadius: radii.pill,
    overflow: 'hidden',
  },
  regionFill: {
    height: '100%',
    borderRadius: radii.pill,
  },
  regionValue: {
    width: 52,
    textAlign: 'right',
  },
  trendChart: {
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
    height: 130,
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
});
