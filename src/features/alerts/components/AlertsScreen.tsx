import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DrawerMenuButton } from '@/components/navigation';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { ErrorState, LoadingState } from '@/components/ui/state/StateViews';
import { surface, text as textColors } from '@/constants/theme/colors';
import { layout, spacing } from '@/constants/theme/spacing';

import { useAlertsState } from '../state';

import { AlertListSection } from './AlertListSection';
import { AlertsOverview } from './AlertsOverview';

export interface AlertsScreenProps {
  readonly onSelectAlert: (id: string) => void;
  readonly loading?: boolean;
  readonly error?: string | null;
  readonly onRetry?: () => void;
}

/** Consolidated read-only alerts and notifications screen with local read state. */
export function AlertsScreen({
  onSelectAlert,
  loading = false,
  error = null,
  onRetry,
}: AlertsScreenProps) {
  const { alerts, unreadCount, markAsRead, markAsUnread, markAllAsRead } = useAlertsState();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title="Alerts & Notifications"
        subtitle="Illustrative monitoring alerts"
        leftSlot={<DrawerMenuButton />}
        style={styles.header}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        testID="alerts-scroll"
      >
        <Card padding="lg" testID="alerts-intro">
          <AppText variant="overline" color={textColors.secondary}>
            Ministry of Mines, Ethiopia
          </AppText>
          <AppText variant="heading" color={textColors.primary}>
            Items needing attention
          </AppText>
          <AppText variant="bodySmall" color={textColors.secondary}>
            {unreadCount} unread · Illustrative alerts only · No notification delivery configured
          </AppText>
          <View style={styles.actions}>
            <Button
              label="Mark all as read"
              variant="secondary"
              size="sm"
              disabled={unreadCount === 0}
              onPress={markAllAsRead}
              testID="alerts-mark-all-read"
            />
          </View>
        </Card>

        {loading ? (
          <LoadingState message="Loading alerts…" skeletonLines={5} testID="alerts-loading" />
        ) : error ? (
          <ErrorState
            title="Alerts unavailable"
            message={error}
            onRetry={onRetry}
            testID="alerts-error"
          />
        ) : (
          <>
            <AlertsOverview alerts={alerts} />
            <AlertListSection
              alerts={alerts}
              onSelectAlert={onSelectAlert}
              onMarkRead={markAsRead}
              onMarkUnread={markAsUnread}
            />
            <AppText variant="caption" color={textColors.tertiary} style={styles.footer}>
              Alerts are derived from illustrative licence, report and revenue mock data. They are
              not official Ministry notifications.
            </AppText>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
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
    gap: layout.sectionGap,
    paddingBottom: spacing.giant,
  },
  actions: {
    marginTop: spacing.md,
    alignSelf: 'flex-start',
  },
  footer: {
    marginTop: spacing.sm,
  },
});
