import { StyleSheet, View, useWindowDimensions } from 'react-native';

import { MetricCard } from '@/components/ui/MetricCard';
import { spacing } from '@/constants/theme/spacing';

import { formatCount, formatDeltaPercent, formatEtb } from '../format';
import type { KpiMetric } from '../types';

export interface KpiGridProps {
  readonly kpis: readonly KpiMetric[];
}

/** Two-column KPI grid that collapses to one column on narrow screens. */
export function KpiGrid({ kpis }: KpiGridProps) {
  const { width } = useWindowDimensions();
  const compact = width < 360;
  const itemWidth = compact ? '100%' : '48.3%';

  return (
    <View style={styles.grid} testID="dashboard-kpi-grid">
      {kpis.map((kpi) => (
        <View key={kpi.id} style={[styles.item, { width: itemWidth }]}>
          <MetricCard
            label={kpi.label}
            value={kpi.unit === 'etb' ? formatEtb(kpi.value) : formatCount(kpi.value)}
            delta={formatDeltaPercent(kpi.deltaPercent)}
            deltaDirection={kpi.deltaPercent > 0 ? 'up' : kpi.deltaPercent < 0 ? 'down' : 'flat'}
            deltaTone={kpi.deltaTone}
            caption={kpi.caption}
            icon={kpi.icon}
            iconTone={kpi.iconTone}
            size={compact ? 'compact' : 'regular'}
            testID={`kpi-${kpi.id}`}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  item: {
    minWidth: 0,
  },
});
