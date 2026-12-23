import { StyleSheet, View } from 'react-native';

import { componentRadii } from '@/constants/theme/radii';
import { spacing } from '@/constants/theme/spacing';
import { tonePalettes } from '@/constants/theme/tones';
import type { DataSourceKind } from '@/services/data-source/types';
import type { IconName } from '@/types/ui';

import { AppText } from './AppText';
import { Icon } from './Icon';

export interface DataSourceBadgeProps {
  readonly source: DataSourceKind;
  /** Shown when `api` was requested but a verified endpoint was unavailable. */
  readonly fallback?: boolean;
  readonly testID?: string;
}

const LABELS: Record<DataSourceKind, string> = {
  mock: 'Illustrative data',
  api: 'Live backend data',
};

const ICONS: Record<DataSourceKind, IconName> = {
  mock: 'flask-outline',
  api: 'cloud-done-outline',
};

/**
 * Marks which data source is active so executives never mistake illustrative
 * fixtures for official Ministry figures.
 */
export function DataSourceBadge({ source, fallback = false, testID }: DataSourceBadgeProps) {
  const palette = tonePalettes[source === 'api' ? 'success' : 'gold'];
  const label = fallback ? 'Illustrative data (API unavailable)' : LABELS[source];
  return (
    <View
      accessible
      accessibilityLabel={label}
      style={[styles.badge, { backgroundColor: palette.soft }]}
      testID={testID ?? 'data-source-badge'}
    >
      <Icon name={ICONS[source]} size={14} color={palette.text} />
      <AppText variant="overline" color={palette.text}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xxs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: componentRadii.badge,
  },
});
