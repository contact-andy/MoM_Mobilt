import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { border, text as textColors } from '@/constants/theme/colors';
import { spacing } from '@/constants/theme/spacing';

import { formatEtb, formatRate } from '../format';
import type { AnalyticsSnapshot } from '../types';

export interface RegionalPerformanceSectionProps {
  readonly snapshot: AnalyticsSnapshot;
}

/** Side-by-side regional comparison across licences, revenue and report compliance. */
export function RegionalPerformanceSection({ snapshot }: RegionalPerformanceSectionProps) {
  return (
    <Card padding="lg" testID="analytics-regional">
      <SectionHeader
        title="Regional performance"
        subtitle={`${snapshot.periodLabel} · illustrative comparison`}
      />
      {snapshot.regionalPerformance.length === 0 ? (
        <AppText variant="bodySmall" color={textColors.secondary}>
          No regional data available.
        </AppText>
      ) : (
        <View style={styles.table}>
          <View style={styles.headerRow}>
            <AppText variant="overline" color={textColors.secondary} style={styles.region}>
              Region
            </AppText>
            <AppText variant="overline" color={textColors.secondary} style={styles.numeric}>
              Licences
            </AppText>
            <AppText variant="overline" color={textColors.secondary} style={styles.numeric}>
              Active
            </AppText>
            <AppText variant="overline" color={textColors.secondary} style={styles.numeric}>
              Revenue
            </AppText>
            <AppText variant="overline" color={textColors.secondary} style={styles.numeric}>
              Compliance
            </AppText>
          </View>
          {snapshot.regionalPerformance.map((row) => (
            <View key={row.region} style={styles.row} testID={`analytics-region-${row.region}`}>
              <AppText variant="label" color={textColors.primary} style={styles.region}>
                {row.region}
              </AppText>
              <AppText variant="bodySmall" color={textColors.secondary} style={styles.numeric}>
                {row.licences}
              </AppText>
              <AppText variant="bodySmall" color={textColors.secondary} style={styles.numeric}>
                {row.activeLicences}
              </AppText>
              <AppText variant="bodySmall" color={textColors.secondary} style={styles.numeric}>
                {formatEtb(row.collected)}
              </AppText>
              <AppText variant="bodySmall" color={textColors.secondary} style={styles.numeric}>
                {formatRate(row.complianceRate)}
              </AppText>
            </View>
          ))}
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  table: {
    marginTop: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: border.strong,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: border.default,
  },
  region: {
    flex: 1.1,
  },
  numeric: {
    flex: 1,
    textAlign: 'right',
  },
});
