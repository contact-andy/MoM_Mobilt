import { StyleSheet, View } from 'react-native';

import { ChartCard } from '@/components/charts/ChartCard';
import { AppText } from '@/components/ui/AppText';
import { border, brand, text as textColors } from '@/constants/theme/colors';
import { radii } from '@/constants/theme/radii';
import { spacing } from '@/constants/theme/spacing';

import { formatCount, formatEtb } from '../format';
import type { RegionalPerformance } from '../types';

export interface RegionalPerformanceCardProps {
  readonly regional: readonly RegionalPerformance[];
  readonly scopeLabel: string;
}

/** Regional comparison of licences and revenue. */
export function RegionalPerformanceCard({ regional, scopeLabel }: RegionalPerformanceCardProps) {
  const maxRevenue = Math.max(1, ...regional.map((r) => r.revenue));
  return (
    <ChartCard
      title="Regional performance"
      subtitle={`Top regions · ${scopeLabel}`}
      summary={regional
        .map((r) => `${r.region}: ${formatCount(r.licences)} licences, ${formatEtb(r.revenue)}`)
        .join('. ')}
      testID="dashboard-regional"
    >
      <View style={styles.list}>
        {regional.map((row) => {
          const pct = (row.revenue / maxRevenue) * 100;
          return (
            <View key={row.region} style={styles.row}>
              <View style={styles.header}>
                <AppText variant="label" color={textColors.primary}>
                  {row.region}
                </AppText>
                <AppText variant="bodySmall" color={textColors.secondary}>
                  {formatCount(row.licences)} licences
                </AppText>
              </View>
              <View
                style={styles.track}
                accessible
                accessibilityRole="progressbar"
                accessibilityLabel={`${row.region} revenue`}
                accessibilityValue={{
                  min: 0,
                  max: maxRevenue,
                  now: row.revenue,
                  text: formatEtb(row.revenue),
                }}
              >
                <View style={[styles.fill, { width: `${pct}%` }]} />
              </View>
              <AppText variant="caption" color={textColors.secondary}>
                {formatEtb(row.revenue)}
              </AppText>
            </View>
          );
        })}
      </View>
    </ChartCard>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.md,
  },
  row: {
    gap: spacing.xs,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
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
    backgroundColor: brand.gold,
  },
});
