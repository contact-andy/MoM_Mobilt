import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { text as textColors } from '@/constants/theme/colors';
import { componentRadii } from '@/constants/theme/radii';
import { layout, spacing } from '@/constants/theme/spacing';
import { tonePalettes } from '@/constants/theme/tones';
import type { Tone } from '@/types/ui';

import { EXPIRY_BUCKET_LABELS, getExpiryBucket } from '../expiry';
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
} as const satisfies Record<ReturnType<typeof getExpiryBucket>, Tone>;

export interface LicenceCardProps {
  readonly licence: Licence;
  readonly onPress: () => void;
  readonly today?: Date;
}

/** Compact list card with licence identity, holder, mineral/type/region and expiry. */
export function LicenceCard({ licence, onPress, today }: LicenceCardProps) {
  const bucket = getExpiryBucket(licence.expiryDate, today);
  const palette = tonePalettes[expiryTones[bucket]];

  return (
    <Card
      padding="md"
      onPress={onPress}
      accessibilityHint={`Opens details for ${licence.licenceNumber}`}
      testID={`licence-card-${licence.id}`}
    >
      <View style={styles.header}>
        <View style={styles.numberBlock}>
          <AppText variant="label" color={textColors.primary} numberOfLines={1}>
            {licence.licenceNumber}
          </AppText>
          <AppText variant="caption" color={textColors.secondary} numberOfLines={1}>
            {licence.type}
          </AppText>
        </View>
        <StatusBadge label={licence.status} tone={statusTones[licence.status]} size="sm" />
      </View>

      <AppText
        variant="bodySmall"
        color={textColors.primary}
        numberOfLines={2}
        style={styles.holder}
      >
        {licence.holder}
      </AppText>

      <View style={styles.metaRow}>
        <AppText variant="caption" color={textColors.secondary}>
          {licence.mineral} · {licence.region}
        </AppText>
        <AppText variant="caption" color={textColors.secondary}>
          Expiry {licence.expiryDate}
        </AppText>
      </View>

      <View style={[styles.expiryTag, { backgroundColor: palette.soft }]}>
        <AppText variant="overline" color={palette.text}>
          {EXPIRY_BUCKET_LABELS[bucket]}
        </AppText>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  numberBlock: {
    flex: 1,
    gap: spacing.xxs,
  },
  holder: {
    marginBottom: spacing.xs,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: spacing.xs,
    marginTop: spacing.xxs,
  },
  expiryTag: {
    alignSelf: 'flex-start',
    marginTop: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: componentRadii.badge,
    minHeight: layout.touchTarget / 2,
    justifyContent: 'center',
  },
});
