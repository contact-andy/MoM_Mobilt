import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DrawerMenuButton } from '@/components/navigation';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { ErrorState, LoadingState } from '@/components/ui/state/StateViews';
import { surface, text as textColors } from '@/constants/theme/colors';
import { layout, spacing } from '@/constants/theme/spacing';

import { useComplianceSnapshot } from '../service';

import { ComplianceSection } from './ComplianceSection';
import { ReportListSection } from './ReportListSection';
import { ReportsOverview } from './ReportsOverview';

export interface ReportsScreenProps {
  readonly onSelectReport: (reference: string) => void;
  readonly loading?: boolean;
  readonly error?: string | null;
  readonly onRetry?: () => void;
}

/** Read-only reports and compliance monitoring screen. */
export function ReportsScreen({
  onSelectReport,
  loading = false,
  error = null,
  onRetry,
}: ReportsScreenProps) {
  const { data: snapshot } = useComplianceSnapshot();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title="Reports"
        subtitle="Compliance monitoring · illustrative data"
        leftSlot={<DrawerMenuButton />}
        style={styles.header}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        testID="reports-scroll"
      >
        <Card padding="lg" testID="reports-intro">
          <AppText variant="overline" color={textColors.secondary}>
            Ministry of Mines, Ethiopia
          </AppText>
          <AppText variant="heading" color={textColors.primary}>
            Reports & compliance
          </AppText>
          <AppText variant="bodySmall" color={textColors.secondary}>
            Illustrative reporting obligations · Not official Ministry records
          </AppText>
        </Card>

        {loading ? (
          <LoadingState message="Loading reports…" skeletonLines={5} testID="reports-loading" />
        ) : error ? (
          <ErrorState
            title="Reports unavailable"
            message={error}
            onRetry={onRetry}
            testID="reports-error"
          />
        ) : !snapshot ? (
          <LoadingState message="Loading reports…" skeletonLines={5} testID="reports-loading" />
        ) : (
          <>
            <ReportsOverview snapshot={snapshot} />
            <ComplianceSection snapshot={snapshot} onSelectReport={onSelectReport} />
            <ReportListSection reports={snapshot.reports} onSelectReport={onSelectReport} />
            <AppText variant="caption" color={textColors.tertiary} style={styles.footer}>
              Figures shown are illustrative mock data for product development and review only. This
              module is read-only and does not submit, approve or edit reports.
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
  footer: {
    marginTop: spacing.sm,
  },
});
