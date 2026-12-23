import { ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { text as textColors } from '@/constants/theme/colors';
import { spacing } from '@/constants/theme/spacing';

import {
  EXPIRY_BUCKET_LABELS,
  LICENCE_REGIONS,
  LICENCE_STATUSES,
  LICENCE_TYPES,
  type ExpiryBucket,
  type LicenceFilters,
  type LicenceStatus,
  type LicenceType,
} from '../index';

const EXPIRY_OPTIONS: readonly ExpiryBucket[] = ['expired', 'within30', 'within90', 'later'];

export interface LicenceFilterPanelProps {
  readonly filters: LicenceFilters;
  readonly onChange: (filters: LicenceFilters) => void;
  readonly onReset: () => void;
}

/** Filter chips for status, type, region and expiry, plus a reset action. */
export function LicenceFilterPanel({ filters, onChange, onReset }: LicenceFilterPanelProps) {
  const toggle = <T extends string>(
    field: 'status' | 'type' | 'region' | 'expiry',
    value: T | 'All',
  ) => {
    onChange({ ...filters, [field]: filters[field] === value ? 'All' : value });
  };

  return (
    <Card padding="md" testID="licence-filter-panel">
      <View style={styles.header}>
        <AppText variant="label" color={textColors.primary}>
          Filters
        </AppText>
        <Button
          label="Reset"
          variant="ghost"
          size="sm"
          onPress={onReset}
          testID="licence-reset-filters"
        />
      </View>

      <AppText variant="overline" color={textColors.secondary} style={styles.groupLabel}>
        Status
      </AppText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        {(['All', ...LICENCE_STATUSES] as const).map((value) => (
          <Chip
            key={value}
            label={value}
            selected={filters.status === value}
            onPress={() => toggle<LicenceStatus>('status', value)}
            accessibilityHint={`Filter by status ${value}`}
            testID={`filter-status-${value.toLowerCase()}`}
          />
        ))}
      </ScrollView>

      <AppText variant="overline" color={textColors.secondary} style={styles.groupLabel}>
        Licence type
      </AppText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        {(['All', ...LICENCE_TYPES] as const).map((value) => (
          <Chip
            key={value}
            label={value}
            selected={filters.type === value}
            onPress={() => toggle<LicenceType>('type', value)}
            accessibilityHint={`Filter by licence type ${value}`}
            testID={`filter-type-${value.toLowerCase().replace(/[^a-z]+/g, '-')}`}
          />
        ))}
      </ScrollView>

      <AppText variant="overline" color={textColors.secondary} style={styles.groupLabel}>
        Region
      </AppText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        {['All', ...LICENCE_REGIONS].map((value) => (
          <Chip
            key={value}
            label={value}
            selected={filters.region === value}
            onPress={() => toggle('region', value)}
            accessibilityHint={`Filter by region ${value}`}
            testID={`filter-region-${value.toLowerCase().replace(/[^a-z]+/g, '-')}`}
          />
        ))}
      </ScrollView>

      <AppText variant="overline" color={textColors.secondary} style={styles.groupLabel}>
        Expiry period
      </AppText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        {EXPIRY_OPTIONS.map((value) => (
          <Chip
            key={value}
            label={EXPIRY_BUCKET_LABELS[value]}
            selected={filters.expiry === value}
            onPress={() => toggle('expiry', value)}
            accessibilityHint={`Filter by ${EXPIRY_BUCKET_LABELS[value]}`}
            testID={`filter-expiry-${value}`}
          />
        ))}
      </ScrollView>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  groupLabel: {
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  row: {
    gap: spacing.sm,
    paddingBottom: spacing.xxs,
  },
});
