import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DrawerMenuButton } from '@/components/navigation';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { EmptyState } from '@/components/ui/state/StateViews';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { surface, text as textColors } from '@/constants/theme/colors';
import { spacing } from '@/constants/theme/spacing';
import type { Tone } from '@/types/ui';

import { formatAlertTimestamp } from '../format';
import type { AlertPriority, AlertRecord } from '../types';

const PRIORITY_TONES: Record<AlertPriority, Tone> = {
  Critical: 'danger',
  High: 'warning',
  Medium: 'gold',
  Low: 'info',
};

export interface AlertDetailScreenProps {
  readonly alert?: AlertRecord;
  readonly onBack?: () => void;
  readonly onOpenRelated?: (href: string) => void;
  readonly onMarkRead?: () => void;
  readonly onMarkUnread?: () => void;
}

/** Read-only full alert detail with a deep link to the related entity where supported. */
export function AlertDetailScreen({
  alert,
  onBack,
  onOpenRelated,
  onMarkRead,
  onMarkUnread,
}: AlertDetailScreenProps) {
  if (!alert) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScreenHeader title="Alert details" leftSlot={<DrawerMenuButton />} onBack={onBack} />
        <EmptyState
          title="Alert not found"
          message="This illustrative alert is not in the mock dataset."
          actionLabel="Back to alerts"
          onActionPress={onBack}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title="Alert details"
        leftSlot={<DrawerMenuButton />}
        onBack={onBack}
        style={styles.header}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        testID="alert-detail"
      >
        <Card padding="lg">
          <View style={styles.titleRow}>
            <AppText variant="heading" color={textColors.primary} style={styles.title}>
              {alert.title}
            </AppText>
            <StatusBadge label={alert.priority} tone={PRIORITY_TONES[alert.priority]} />
          </View>
          <View style={styles.metaRow}>
            <StatusBadge
              label={alert.isRead ? 'Read' : 'Unread'}
              tone={alert.isRead ? 'neutral' : 'gold'}
              size="sm"
            />
            <AppText variant="caption" color={textColors.secondary}>
              {alert.category}
            </AppText>
          </View>
          <AppText variant="caption" color={textColors.tertiary}>
            Illustrative monitoring alert · Not an official Ministry notification
          </AppText>
        </Card>

        <Card padding="lg" testID="alert-description">
          <AppText variant="sectionTitle" color={textColors.primary} style={styles.sectionTitle}>
            Full description
          </AppText>
          <AppText variant="bodySmall" color={textColors.secondary}>
            {alert.fullDescription}
          </AppText>
        </Card>

        <Card padding="lg" testID="alert-metadata">
          <AppText variant="sectionTitle" color={textColors.primary} style={styles.sectionTitle}>
            Alert information
          </AppText>
          <DetailRow label="Category" value={alert.category} />
          <DetailRow label="Priority" value={alert.priority} />
          <DetailRow label="Created" value={formatAlertTimestamp(alert.createdAt)} />
          <DetailRow label="Status" value={alert.isRead ? 'Read' : 'Unread'} />
          <DetailRow label="Related entity" value={alert.relatedEntity.type} />
          <DetailRow label="Reference" value={alert.relatedEntity.label} />
        </Card>

        {alert.relatedEntity.href && onOpenRelated ? (
          <Button
            label={`Open related ${alert.relatedEntity.type}`}
            variant="primary"
            onPress={() => onOpenRelated(alert.relatedEntity.href as string)}
            testID="alert-open-related"
          />
        ) : null}

        <View style={styles.actions}>
          <Button
            label={alert.isRead ? 'Mark as unread' : 'Mark as read'}
            variant="secondary"
            size="sm"
            onPress={() => (alert.isRead ? onMarkUnread?.() : onMarkRead?.())}
            testID="alert-detail-toggle-read"
          />
        </View>

        <AppText variant="caption" color={textColors.tertiary}>
          No push, SMS, email or backend notification service is connected. Read state is local to
          this session.
        </AppText>
      </ScrollView>
    </SafeAreaView>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <AppText variant="bodySmall" color={textColors.secondary} style={styles.detailLabel}>
        {label}
      </AppText>
      <AppText variant="label" color={textColors.primary} style={styles.detailValue}>
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: surface.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.lg,
    paddingBottom: spacing.giant,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  title: {
    flex: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    marginBottom: spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  detailLabel: {
    flex: 1,
  },
  detailValue: {
    flex: 1,
    textAlign: 'right',
  },
  actions: {
    alignSelf: 'flex-start',
  },
});
