import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { Divider } from '@/components/ui/Divider';
import { EmptyState } from '@/components/ui/state/StateViews';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { TextField } from '@/components/ui/TextField';
import { brand, text as textColors } from '@/constants/theme/colors';
import { componentRadii } from '@/constants/theme/radii';
import { spacing } from '@/constants/theme/spacing';
import type { Tone } from '@/types/ui';

import { formatAlertTimestamp } from '../format';
import {
  ALERT_CATEGORIES,
  ALERT_DATE_FILTERS,
  ALERT_PRIORITIES,
  DEFAULT_ALERT_FILTERS,
  filterAlerts,
} from '../mock';
import type { AlertFilters, AlertPriority, AlertRecord } from '../types';

const PRIORITY_TONES: Record<AlertPriority, Tone> = {
  Critical: 'danger',
  High: 'warning',
  Medium: 'gold',
  Low: 'info',
};

export interface AlertListSectionProps {
  readonly alerts: readonly AlertRecord[];
  readonly onSelectAlert: (id: string) => void;
  readonly onMarkRead: (id: string) => void;
  readonly onMarkUnread: (id: string) => void;
}

/** Searchable, filterable alert list with local read/unread toggles. */
export function AlertListSection({
  alerts,
  onSelectAlert,
  onMarkRead,
  onMarkUnread,
}: AlertListSectionProps) {
  const [filters, setFilters] = useState<AlertFilters>(DEFAULT_ALERT_FILTERS);
  const results = useMemo(() => filterAlerts(alerts, filters), [alerts, filters]);

  return (
    <View style={styles.stack} testID="alert-list-section">
      <Card padding="md" testID="alert-filter-panel">
        <TextField
          label="Search alerts"
          value={filters.search}
          onChangeText={(search) => setFilters((prev) => ({ ...prev, search }))}
          placeholder="Title, category, licence, report, reference"
          leftIcon="search-outline"
          variant="boxed"
          testID="alert-search"
        />

        <AppText variant="overline" color={textColors.secondary} style={styles.groupLabel}>
          Read status
        </AppText>
        <View style={styles.chipRow}>
          {(['All', 'Unread', 'Read'] as const).map((value) => (
            <Chip
              key={value}
              label={value}
              selected={filters.readState === value}
              onPress={() => setFilters((prev) => ({ ...prev, readState: value }))}
              testID={`alert-filter-read-${value.toLowerCase()}`}
            />
          ))}
        </View>

        <AppText variant="overline" color={textColors.secondary} style={styles.groupLabel}>
          Category
        </AppText>
        <View style={styles.chipRow}>
          {(['All', ...ALERT_CATEGORIES] as const).map((value) => (
            <Chip
              key={value}
              label={value}
              selected={filters.category === value}
              onPress={() => setFilters((prev) => ({ ...prev, category: value }))}
              testID={`alert-filter-category-${value.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
            />
          ))}
        </View>

        <AppText variant="overline" color={textColors.secondary} style={styles.groupLabel}>
          Priority
        </AppText>
        <View style={styles.chipRow}>
          {(['All', ...ALERT_PRIORITIES.map((p) => p.priority)] as const).map((value) => (
            <Chip
              key={value}
              label={value}
              selected={filters.priority === value}
              onPress={() => setFilters((prev) => ({ ...prev, priority: value }))}
              testID={`alert-filter-priority-${value.toLowerCase()}`}
            />
          ))}
        </View>

        <AppText variant="overline" color={textColors.secondary} style={styles.groupLabel}>
          Date
        </AppText>
        <View style={styles.chipRow}>
          {ALERT_DATE_FILTERS.map((value) => (
            <Chip
              key={value}
              label={value}
              selected={filters.date === value}
              onPress={() => setFilters((prev) => ({ ...prev, date: value }))}
              testID={`alert-filter-date-${value.toLowerCase().replace(/\s+/g, '-')}`}
            />
          ))}
        </View>

        <View style={styles.footerRow}>
          <AppText variant="caption" color={textColors.secondary}>
            {results.length} {results.length === 1 ? 'alert' : 'alerts'}
          </AppText>
          <Chip
            label="Reset filters"
            onPress={() => setFilters(DEFAULT_ALERT_FILTERS)}
            testID="alert-reset-filters"
          />
        </View>
      </Card>

      {results.length === 0 ? (
        <EmptyState
          title="No matching alerts"
          message="Try a different search term or reset your filters."
          actionLabel="Reset filters"
          onActionPress={() => setFilters(DEFAULT_ALERT_FILTERS)}
          testID="alert-empty"
        />
      ) : (
        <View style={styles.list} testID="alert-record-list">
          {results.map((alert, index) => (
            <View key={alert.id}>
              {index > 0 ? <Divider /> : null}
              <AlertCard
                alert={alert}
                onSelect={() => onSelectAlert(alert.id)}
                onToggleRead={() => (alert.isRead ? onMarkUnread(alert.id) : onMarkRead(alert.id))}
              />
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

function AlertCard({
  alert,
  onSelect,
  onToggleRead,
}: {
  readonly alert: AlertRecord;
  readonly onSelect: () => void;
  readonly onToggleRead: () => void;
}) {
  return (
    <Card padding="md">
      <Pressable
        accessible
        accessibilityRole="button"
        accessibilityLabel={`${alert.title}. ${alert.shortDescription}`}
        accessibilityHint="Opens alert details"
        onPress={onSelect}
        style={styles.cardPress}
        testID={`alert-card-${alert.id}`}
      >
        <View style={styles.header}>
          <View style={styles.titleBlock}>
            {!alert.isRead ? <View style={styles.unreadDot} /> : null}
            <AppText variant="label" color={textColors.primary} style={styles.title}>
              {alert.title}
            </AppText>
          </View>
          <StatusBadge label={alert.priority} tone={PRIORITY_TONES[alert.priority]} size="sm" />
        </View>
        <AppText variant="bodySmall" color={textColors.secondary} style={styles.description}>
          {alert.shortDescription}
        </AppText>
        <AppText variant="caption" color={textColors.tertiary}>
          {alert.category} · {alert.relatedEntity.label} · {formatAlertTimestamp(alert.createdAt)}
        </AppText>
      </Pressable>

      <View style={styles.actions}>
        <Button
          label={alert.isRead ? 'Mark as unread' : 'Mark as read'}
          variant="ghost"
          size="sm"
          onPress={onToggleRead}
          testID={`alert-toggle-read-${alert.id}`}
        />
        <Button
          label="View details"
          variant="ghost"
          size="sm"
          onPress={onSelect}
          testID={`alert-open-${alert.id}`}
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: spacing.md,
  },
  groupLabel: {
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  list: {
    gap: spacing.sm,
  },
  cardPress: {
    gap: spacing.xs,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  titleBlock: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  title: {
    flex: 1,
  },
  unreadDot: {
    width: spacing.sm,
    height: spacing.sm,
    borderRadius: componentRadii.badge,
    backgroundColor: brand.goldInk,
  },
  description: {
    marginTop: spacing.xxs,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
});
