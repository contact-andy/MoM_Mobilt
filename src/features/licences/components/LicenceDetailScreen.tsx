import { useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DrawerMenuButton } from '@/components/navigation';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Divider } from '@/components/ui/Divider';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { EmptyState } from '@/components/ui/state/StateViews';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { surface, text as textColors } from '@/constants/theme/colors';
import { componentRadii } from '@/constants/theme/radii';
import { spacing } from '@/constants/theme/spacing';
import { tonePalettes } from '@/constants/theme/tones';
import type { Tone } from '@/types/ui';

import { EXPIRY_BUCKET_LABELS, daysUntil, getExpiryBucket } from '../expiry';
import { MOCK_TODAY } from '../mock';
import { useLicence } from '../service';
import type { Licence } from '../types';

const statusTones: Record<Licence['status'], Tone> = {
  Active: 'success',
  Expired: 'danger',
  Suspended: 'warning',
};

const expiryTones = {
  expired: 'danger',
  within30: 'warning',
  within90: 'gold',
  later: 'neutral',
} as const;

export interface LicenceDetailScreenProps {
  readonly licenceId: string;
  readonly onBack?: () => void;
}

/** Detailed read-only view of a single illustrative licence, including its timeline. */
export function LicenceDetailScreen({ licenceId, onBack }: LicenceDetailScreenProps) {
  const { data: licence } = useLicence(licenceId);
  const today = useMemo(() => new Date(`${MOCK_TODAY}T00:00:00Z`), []);

  if (!licence) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScreenHeader title="Licence details" leftSlot={<DrawerMenuButton />} onBack={onBack} />
        <EmptyState
          title="Licence not found"
          message="This illustrative licence record is not in the mock dataset."
          actionLabel="Back to licences"
          onActionPress={onBack}
        />
      </SafeAreaView>
    );
  }

  const bucket = getExpiryBucket(licence.expiryDate, today);
  const days = daysUntil(licence.expiryDate, today);
  const expiryPalette = tonePalettes[expiryTones[bucket]];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title="Licence details"
        leftSlot={<DrawerMenuButton />}
        onBack={onBack}
        style={styles.header}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        testID="licence-detail"
      >
        <Card padding="lg">
          <View style={styles.titleRow}>
            <AppText variant="heading" color={textColors.primary} style={styles.number}>
              {licence.licenceNumber}
            </AppText>
            <StatusBadge label={licence.status} tone={statusTones[licence.status]} />
          </View>
          <AppText variant="subheading" color={textColors.primary}>
            {licence.holder}
          </AppText>
          <AppText variant="caption" color={textColors.secondary}>
            Illustrative mock record · Not an official Ministry record
          </AppText>

          <View style={[styles.expiryBanner, { backgroundColor: expiryPalette.soft }]}>
            <AppText variant="label" color={expiryPalette.text}>
              {EXPIRY_BUCKET_LABELS[bucket]}
            </AppText>
            <AppText variant="bodySmall" color={expiryPalette.text}>
              {bucket === 'expired'
                ? `Expired on ${licence.expiryDate}`
                : `${days} ${days === 1 ? 'day' : 'days'} until expiry (${licence.expiryDate})`}
            </AppText>
          </View>
        </Card>

        <DetailSection title="Licence information">
          <DetailRow label="Licence number" value={licence.licenceNumber} />
          <DetailRow label="Licence type" value={licence.type} />
          <DetailRow label="Holder" value={licence.holder} />
          <DetailRow label="Minerals" value={licence.minerals.join(', ')} />
          <DetailRow label="Region" value={licence.region} />
          <DetailRow label="Location" value={licence.location} />
          <DetailRow label="Grant date" value={licence.grantDate} />
          <DetailRow label="Expiry date" value={licence.expiryDate} />
          <DetailRow
            label="Duration"
            value={licence.durationYears ? `${licence.durationYears} years` : 'Not specified'}
          />
        </DetailSection>

        <DetailSection title="Compliance information">
          <DetailRow label="Reports due" value={String(licence.compliance.reportsDue)} />
          <DetailRow
            label="Reports submitted"
            value={String(licence.compliance.reportsSubmitted)}
          />
          <DetailRow label="Reports overdue" value={String(licence.compliance.reportsOverdue)} />
          <AppText variant="bodySmall" color={textColors.secondary} style={styles.note}>
            {licence.compliance.note}
          </AppText>
        </DetailSection>

        <DetailSection title="Timeline (illustrative events)">
          <View style={styles.timeline}>
            {licence.timeline.map((event, index) => (
              <View key={event.id}>
                {index > 0 ? <Divider style={styles.divider} /> : null}
                <View style={styles.timelineRow}>
                  <View
                    style={[styles.timelineDot, { backgroundColor: tonePalettes[event.tone].base }]}
                  />
                  <View style={styles.timelineBody}>
                    <AppText variant="label" color={textColors.primary}>
                      {event.title}
                    </AppText>
                    <AppText variant="caption" color={textColors.secondary}>
                      {event.date}
                    </AppText>
                    <AppText variant="bodySmall" color={textColors.secondary}>
                      {event.description}
                    </AppText>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </DetailSection>

        <AppText variant="caption" color={textColors.tertiary} style={styles.footer}>
          Historical events and compliance figures are illustrative only and are not official
          Ministry records.
        </AppText>
      </ScrollView>
    </SafeAreaView>
  );
}

function DetailSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card padding="lg" testID={`detail-section-${title.toLowerCase().replace(/[^a-z]+/g, '-')}`}>
      <AppText variant="sectionTitle" color={textColors.primary} style={styles.sectionTitle}>
        {title}
      </AppText>
      {children}
    </Card>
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
  number: {
    flex: 1,
  },
  expiryBanner: {
    marginTop: spacing.md,
    padding: spacing.md,
    borderRadius: componentRadii.card,
    gap: spacing.xxs,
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
  timeline: {
    gap: spacing.sm,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  timelineDot: {
    width: spacing.sm,
    height: spacing.sm,
    borderRadius: componentRadii.badge,
    marginTop: spacing.xs,
  },
  timelineBody: {
    flex: 1,
    gap: spacing.xxs,
  },
  divider: {
    marginVertical: spacing.xxs,
  },
  footer: {
    marginTop: spacing.sm,
  },
});
