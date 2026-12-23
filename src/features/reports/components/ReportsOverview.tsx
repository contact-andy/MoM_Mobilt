import { StyleSheet, View, useWindowDimensions } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { MetricCard } from '@/components/ui/MetricCard';
import { text as textColors } from '@/constants/theme/colors';
import { spacing } from '@/constants/theme/spacing';
import type { IconName, Tone } from '@/types/ui';

import { formatRate } from '../format';
import type { ComplianceSnapshot, ReportStatus } from '../types';

const STATUS_CARDS: readonly {
  status: ReportStatus;
  label: string;
  icon: IconName;
  tone: Tone;
}[] = [
  { status: 'Submitted', label: 'Submitted', icon: 'cloud-upload-outline', tone: 'info' },
  { status: 'In Review', label: 'In Review', icon: 'eye-outline', tone: 'gold' },
  { status: 'Approved', label: 'Approved', icon: 'checkmark-circle-outline', tone: 'success' },
  { status: 'Rejected', label: 'Rejected', icon: 'close-circle-outline', tone: 'danger' },
  { status: 'Due', label: 'Due', icon: 'time-outline', tone: 'neutral' },
  { status: 'Overdue', label: 'Overdue', icon: 'alert-circle-outline', tone: 'warning' },
];

export interface ReportsOverviewProps {
  readonly snapshot: ComplianceSnapshot;
}

/** Report status summary cards plus overall compliance and overdue summary. */
export function ReportsOverview({ snapshot }: ReportsOverviewProps) {
  const { width } = useWindowDimensions();
  const compact = width < 360;
  const itemWidth = compact ? '100%' : '48.3%';
  const size = compact ? 'compact' : 'regular';

  return (
    <View style={styles.stack} testID="reports-overview">
      <View style={styles.grid}>
        <View style={[styles.item, { width: itemWidth }]}>
          <MetricCard
            label="Total reports"
            value={String(snapshot.total)}
            caption="All illustrative reporting obligations"
            icon="clipboard-outline"
            iconTone="gold"
            size={size}
            testID="reports-total"
          />
        </View>
        {STATUS_CARDS.map((card) => (
          <View key={card.status} style={[styles.item, { width: itemWidth }]}>
            <MetricCard
              label={card.label}
              value={String(snapshot.statusCounts[card.status])}
              caption="Reports in this status"
              icon={card.icon}
              iconTone={card.tone}
              size={size}
              testID={`reports-status-${card.status.toLowerCase().replace(/\s+/g, '-')}`}
            />
          </View>
        ))}
      </View>

      <Card padding="md" testID="compliance-summary">
        <AppText variant="sectionTitle" color={textColors.primary}>
          Reporting compliance
        </AppText>
        <AppText variant="bodySmall" color={textColors.secondary}>
          Compliance rate: {formatRate(snapshot.complianceRate)} ({snapshot.onTimeCount} of{' '}
          {snapshot.total} reports Submitted, In Review or Approved and submitted on or before their
          due date). Overdue: {snapshot.overdueCount} reports awaiting submission past their due
          date. All figures are illustrative.
        </AppText>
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
});
