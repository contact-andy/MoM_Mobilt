import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { border, text as textColors } from '@/constants/theme/colors';
import { layout, spacing } from '@/constants/theme/spacing';
import { tonePalettes } from '@/constants/theme/tones';

import type { DashboardAlert } from '../types';

export interface RecentAlertsCardProps {
  readonly alerts: readonly DashboardAlert[];
  readonly onViewAll?: () => void;
  readonly onSelect: (href: string) => void;
}

/** Recent alerts list. Selecting an alert navigates to the relevant module. */
export function RecentAlertsCard({ alerts, onViewAll, onSelect }: RecentAlertsCardProps) {
  return (
    <Card padding="lg" testID="dashboard-alerts">
      <SectionHeader
        title="Recent alerts"
        subtitle="Items needing executive attention"
        actionLabel="View all"
        onActionPress={onViewAll}
      />
      <View style={styles.list}>
        {alerts.map((alert, index) => (
          <View key={alert.id}>
            {index > 0 ? <View style={styles.divider} /> : null}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${alert.title}. ${alert.description}`}
              accessibilityHint="Opens the related module"
              onPress={() => onSelect(alert.href)}
              style={({ pressed }) => [styles.row, { opacity: pressed ? 0.6 : 1 }]}
              testID={`dashboard-alert-${alert.id}`}
            >
              <View style={[styles.dot, { backgroundColor: tonePalettes[alert.tone].base }]} />
              <View style={styles.body}>
                <View style={styles.titleRow}>
                  <AppText variant="label" color={textColors.primary} style={styles.title}>
                    {alert.title}
                  </AppText>
                  <StatusBadge label={alert.severity} tone={alert.tone} size="sm" />
                </View>
                <AppText variant="bodySmall" color={textColors.secondary}>
                  {alert.description}
                </AppText>
                <AppText variant="caption" color={textColors.tertiary}>
                  {alert.dateLabel}
                </AppText>
              </View>
              <Icon name="chevron-forward" size={18} color={textColors.tertiary} />
            </Pressable>
          </View>
        ))}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  list: {
    marginTop: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    paddingVertical: spacing.md,
    minHeight: layout.touchTarget,
  },
  dot: {
    width: spacing.sm,
    height: spacing.sm,
    borderRadius: spacing.sm,
    marginTop: spacing.sm,
  },
  body: {
    flex: 1,
    gap: spacing.xxs,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  title: {
    flex: 1,
  },
  divider: {
    height: StyleSheet.hairlineWidth * 2,
    backgroundColor: border.default,
  },
});
