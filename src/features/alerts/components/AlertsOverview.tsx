import { StyleSheet, View, useWindowDimensions } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { MetricCard } from '@/components/ui/MetricCard';
import { text as textColors } from '@/constants/theme/colors';
import { spacing } from '@/constants/theme/spacing';

import { ALERT_CATEGORIES, ALERT_PRIORITIES, getAlertSummary } from '../mock';
import type { AlertRecord } from '../types';

export interface AlertsOverviewProps {
  readonly alerts: readonly AlertRecord[];
}

/** Alert totals plus grouping by category and priority. */
export function AlertsOverview({ alerts }: AlertsOverviewProps) {
  const { width } = useWindowDimensions();
  const compact = width < 360;
  const itemWidth = compact ? '100%' : '31%';
  const summary = getAlertSummary(alerts);

  return (
    <View style={styles.stack} testID="alerts-overview">
      <View style={styles.grid}>
        <View style={[styles.item, { width: itemWidth }]}>
          <MetricCard
            label="Total alerts"
            value={String(summary.total)}
            caption="Illustrative notifications"
            icon="notifications-outline"
            iconTone="gold"
            size={compact ? 'compact' : 'regular'}
            testID="alerts-total"
          />
        </View>
        <View style={[styles.item, { width: itemWidth }]}>
          <MetricCard
            label="Unread"
            value={String(summary.unread)}
            caption="Awaiting review"
            icon="mail-unread-outline"
            iconTone="warning"
            size={compact ? 'compact' : 'regular'}
            testID="alerts-unread"
          />
        </View>
        <View style={[styles.item, { width: itemWidth }]}>
          <MetricCard
            label="Critical"
            value={String(summary.critical)}
            caption="Highest priority"
            icon="alert-circle-outline"
            iconTone="danger"
            size={compact ? 'compact' : 'regular'}
            testID="alerts-critical"
          />
        </View>
      </View>

      <Card padding="md" testID="alerts-by-category">
        <AppText variant="sectionTitle" color={textColors.primary}>
          By category
        </AppText>
        {ALERT_CATEGORIES.map((category) => (
          <View key={category} style={styles.row}>
            <AppText variant="bodySmall" color={textColors.secondary} style={styles.rowLabel}>
              {category}
            </AppText>
            <AppText
              variant="label"
              color={textColors.primary}
              testID={`alert-category-count-${category.toLowerCase().replace(/[^a-z]+/g, '-')}`}
            >
              {summary.byCategory[category]}
            </AppText>
          </View>
        ))}
      </Card>

      <Card padding="md" testID="alerts-by-priority">
        <AppText variant="sectionTitle" color={textColors.primary}>
          By priority
        </AppText>
        {ALERT_PRIORITIES.map(({ priority }) => (
          <View key={priority} style={styles.row}>
            <AppText variant="bodySmall" color={textColors.secondary} style={styles.rowLabel}>
              {priority}
            </AppText>
            <AppText
              variant="label"
              color={textColors.primary}
              testID={`alert-priority-count-${priority.toLowerCase()}`}
            >
              {summary.byPriority[priority]}
            </AppText>
          </View>
        ))}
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  rowLabel: {
    flex: 1,
  },
});
