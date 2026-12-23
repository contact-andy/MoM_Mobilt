import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { text as textColors } from '@/constants/theme/colors';
import { componentRadii } from '@/constants/theme/radii';
import { spacing } from '@/constants/theme/spacing';
import { tonePalettes } from '@/constants/theme/tones';
import type { Tone } from '@/types/ui';

import { EXPIRY_BUCKET_LABELS, getExpirySummary } from '../expiry';
import type { ExpiryBucket, Licence } from '../types';

const buckets: readonly { key: ExpiryBucket; tone: Tone }[] = [
  { key: 'expired', tone: 'danger' },
  { key: 'within30', tone: 'warning' },
  { key: 'within90', tone: 'gold' },
  { key: 'later', tone: 'neutral' },
];

export interface ExpirySummaryCardProps {
  readonly licences: readonly Licence[];
  readonly onSelectBucket: (bucket: ExpiryBucket | 'All') => void;
  readonly selectedBucket: ExpiryBucket | 'All';
  readonly today?: Date;
}

/** Expiry monitoring summary; selecting a bucket filters the licence list. */
export function ExpirySummaryCard({
  licences,
  onSelectBucket,
  selectedBucket,
  today,
}: ExpirySummaryCardProps) {
  const counts = getExpirySummary(licences, today);
  return (
    <Card padding="md" testID="licence-expiry-summary">
      <AppText variant="overline" color={textColors.secondary}>
        Expiry monitoring · illustrative
      </AppText>
      <View style={styles.grid}>
        {buckets.map(({ key, tone }) => {
          const palette = tonePalettes[tone];
          const selected = selectedBucket === key;
          return (
            <View
              key={key}
              accessible
              accessibilityRole="button"
              accessibilityState={{ selected }}
              accessibilityLabel={`${EXPIRY_BUCKET_LABELS[key]}: ${counts[key]}`}
              accessibilityHint="Filter licences by expiry bucket"
              onTouchEnd={() => onSelectBucket(selected ? 'All' : key)}
              style={[
                styles.tile,
                selected ? styles.tileSelected : null,
                { backgroundColor: palette.soft },
              ]}
              testID={`expiry-bucket-${key}`}
            >
              <AppText variant="kpiValue" color={palette.text}>
                {counts[key]}
              </AppText>
              <AppText variant="caption" color={palette.text} numberOfLines={2}>
                {EXPIRY_BUCKET_LABELS[key]}
              </AppText>
            </View>
          );
        })}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  tile: {
    width: '47%',
    borderRadius: componentRadii.card,
    padding: spacing.md,
    gap: spacing.xxs,
  },
  tileSelected: {
    borderWidth: 2,
    borderColor: textColors.primary,
  },
});
