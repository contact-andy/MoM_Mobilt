import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DrawerMenuButton } from '@/components/navigation';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { EmptyState } from '@/components/ui/state/StateViews';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { surface, text as textColors } from '@/constants/theme/colors';
import { spacing } from '@/constants/theme/spacing';
import type { Tone } from '@/types/ui';

import { getReportByReference } from '../mock';
import type { ReportStatus } from '../types';

const STATUS_TONES: Record<ReportStatus, Tone> = {
  Due: 'neutral',
  Submitted: 'info',
  'In Review': 'gold',
  Approved: 'success',
  Rejected: 'danger',
  Overdue: 'warning',
};

export interface ReportDetailScreenProps {
  readonly reference: string;
  readonly onBack?: () => void;
}

/** Read-only detail view of a single illustrative report obligation. */
export function ReportDetailScreen({ reference, onBack }: ReportDetailScreenProps) {
  const report = getReportByReference(reference);

  if (!report) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScreenHeader title="Report details" leftSlot={<DrawerMenuButton />} onBack={onBack} />
        <EmptyState
          title="Report not found"
          message="This illustrative report is not in the mock dataset."
          actionLabel="Back to reports"
          onActionPress={onBack}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title="Report details"
        leftSlot={<DrawerMenuButton />}
        onBack={onBack}
        style={styles.header}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        testID="report-detail"
      >
        <Card padding="lg">
          <View style={styles.titleRow}>
            <AppText variant="heading" color={textColors.primary} style={styles.reference}>
              {report.reference}
            </AppText>
            <StatusBadge label={report.status} tone={STATUS_TONES[report.status]} />
          </View>
          <AppText variant="subheading" color={textColors.primary}>
            {report.reportType}
          </AppText>
          <AppText variant="caption" color={textColors.secondary}>
            Illustrative mock record · Not an official Ministry report
          </AppText>
        </Card>

        <Card padding="lg" testID="report-information">
          <AppText variant="sectionTitle" color={textColors.primary} style={styles.sectionTitle}>
            Report information
          </AppText>
          <DetailRow label="Report reference" value={report.reference} />
          <DetailRow label="Report type" value={report.reportType} />
          <DetailRow label="Reporting period" value={report.reportingPeriod} />
          <DetailRow label="Due date" value={report.dueDate} />
          <DetailRow label="Submission date" value={report.submissionDate ?? 'Not submitted'} />
          <DetailRow label="Review status" value={report.reviewStatus} />
          <DetailRow label="Status" value={report.status} />
          <AppText variant="bodySmall" color={textColors.secondary} style={styles.note}>
            {report.deadlineRule}
          </AppText>
        </Card>

        <Card padding="lg" testID="report-licence">
          <AppText variant="sectionTitle" color={textColors.primary} style={styles.sectionTitle}>
            Associated licence
          </AppText>
          <DetailRow label="Licence number" value={report.licenceNumber} />
          <DetailRow label="Licence holder" value={report.licenceHolder} />
          <DetailRow label="Licence type" value={report.licenceType} />
          <DetailRow label="Region" value={report.region} />
        </Card>

        {report.complianceObservation ? (
          <Card padding="lg" testID="report-compliance-observation">
            <AppText variant="sectionTitle" color={textColors.primary} style={styles.sectionTitle}>
              Compliance observation
            </AppText>
            <AppText variant="bodySmall" color={textColors.secondary}>
              {report.complianceObservation}
            </AppText>
          </Card>
        ) : null}

        <AppText variant="caption" color={textColors.tertiary}>
          This is a read-only illustrative record. No submission, approval, rejection or document
          workflow is available.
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
    marginBottom: spacing.xs,
  },
  reference: {
    flex: 1,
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
  note: {
    marginTop: spacing.sm,
  },
});
