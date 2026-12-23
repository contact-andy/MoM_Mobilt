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

import { formatEtb, periodLabel } from '../format';
import { REVENUE_CATEGORIES } from '../mock';
import { useRevenueTransaction } from '../service';
import type { RevenueTransaction } from '../types';

const statusTones: Record<RevenueTransaction['status'], Tone> = {
  Paid: 'success',
  Outstanding: 'warning',
};

export interface RevenueTransactionDetailScreenProps {
  readonly reference: string;
  readonly onBack?: () => void;
}

/** Read-only detail view of a single illustrative revenue transaction. */
export function RevenueTransactionDetailScreen({
  reference,
  onBack,
}: RevenueTransactionDetailScreenProps) {
  const { data: transaction } = useRevenueTransaction(reference);

  if (!transaction) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScreenHeader title="Revenue record" leftSlot={<DrawerMenuButton />} onBack={onBack} />
        <EmptyState
          title="Record not found"
          message="This illustrative revenue record is not in the mock dataset."
          actionLabel="Back to revenue"
          onActionPress={onBack}
        />
      </SafeAreaView>
    );
  }

  const categoryLabel =
    REVENUE_CATEGORIES.find((c) => c.key === transaction.category)?.label ?? transaction.category;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title="Revenue record"
        leftSlot={<DrawerMenuButton />}
        onBack={onBack}
        style={styles.header}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        testID="revenue-transaction-detail"
      >
        <Card padding="lg">
          <View style={styles.titleRow}>
            <AppText variant="heading" color={textColors.primary} style={styles.reference}>
              {transaction.reference}
            </AppText>
            <StatusBadge label={transaction.status} tone={statusTones[transaction.status]} />
          </View>
          <AppText variant="sectionTitle" color={textColors.primary}>
            {formatEtb(transaction.amount)}
          </AppText>
          <AppText variant="caption" color={textColors.secondary}>
            Illustrative ETB figure · Not an official Ministry financial record
          </AppText>
        </Card>

        <Card padding="lg" testID="revenue-record-information">
          <AppText variant="sectionTitle" color={textColors.primary} style={styles.sectionTitle}>
            Record information
          </AppText>
          <DetailRow label="Reference" value={transaction.reference} />
          <DetailRow label="Date" value={transaction.date} />
          <DetailRow label="Reporting period" value={periodLabel(transaction.period)} />
          <DetailRow label="Revenue category" value={categoryLabel} />
          <DetailRow label="Amount (ETB)" value={formatEtb(transaction.amount)} />
          <DetailRow label="Payment status" value={transaction.status} />
          <DetailRow label="Region" value={transaction.region} />
          <DetailRow label="Mineral" value={transaction.mineral} />
          <DetailRow label="Licence number" value={transaction.licenceNumber ?? 'Not specified'} />
          <DetailRow label="Licence holder" value={transaction.holder ?? 'Not specified'} />
          <DetailRow label="Licence type" value={transaction.licenceType} />
          <AppText variant="bodySmall" color={textColors.secondary} style={styles.note}>
            {transaction.description}
          </AppText>
        </Card>

        <AppText variant="caption" color={textColors.tertiary}>
          This is a read-only illustrative record. No payment, accounting or approval action is
          available.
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
