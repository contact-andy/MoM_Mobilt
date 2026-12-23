import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { text as textColors } from '@/constants/theme/colors';
import { layout, spacing } from '@/constants/theme/spacing';

import { AppText } from './AppText';
import { IconButton } from './IconButton';

export interface ScreenHeaderProps {
  readonly title: string;
  readonly subtitle?: string;
  /** Shows a back button in the leading slot. Takes precedence over `leftSlot`. */
  readonly onBack?: () => void;
  /** Leading control, e.g. a menu `IconButton`. Ignored when `onBack` is set. */
  readonly leftSlot?: ReactNode;
  /** Trailing controls, e.g. notification bell, search, filter. */
  readonly rightSlot?: ReactNode;
  readonly testID?: string;
  readonly style?: ViewStyle;
}

/**
 * Screen title bar. Left-aligned title with optional leading and trailing controls,
 * matching the approved mockup (menu / back on the left, actions on the right).
 */
export function ScreenHeader({
  title,
  subtitle,
  onBack,
  leftSlot,
  rightSlot,
  testID,
  style,
}: ScreenHeaderProps) {
  const leading = onBack ? (
    <IconButton
      icon="arrow-back"
      label="Back"
      onPress={onBack}
      testID={`${testID ?? 'screen-header'}-back`}
    />
  ) : (
    (leftSlot ?? null)
  );

  return (
    <View style={[styles.row, style]} testID={testID}>
      <View style={styles.leading}>{leading}</View>
      <View style={styles.titleBlock}>
        <AppText
          variant="title"
          color={textColors.primary}
          accessibilityRole="header"
          numberOfLines={1}
        >
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="bodySmall" color={textColors.secondary}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {rightSlot ? <View style={styles.trailing}>{rightSlot}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: layout.touchTarget,
    gap: spacing.xs,
  },
  leading: {
    minWidth: layout.touchTarget,
    alignItems: 'flex-start',
  },
  titleBlock: {
    flex: 1,
    justifyContent: 'center',
  },
  trailing: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
});
