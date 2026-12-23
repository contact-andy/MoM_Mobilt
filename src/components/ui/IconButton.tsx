import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

import { brand, surface, text as textColors } from '@/constants/theme/colors';
import { radii } from '@/constants/theme/radii';
import { layout, spacing } from '@/constants/theme/spacing';
import type { IconName } from '@/types/ui';

import { AppText } from './AppText';
import { Icon } from './Icon';

export interface IconButtonProps {
  readonly icon: IconName;
  /** Required: an icon-only control must be named for screen readers. */
  readonly label: string;
  readonly onPress: () => void;
  readonly variant?: 'ghost' | 'surface';
  /** Count or short text shown as a gold badge, e.g. unread notifications. */
  readonly badge?: number | string;
  readonly disabled?: boolean;
  readonly iconSize?: number;
  readonly testID?: string;
  readonly style?: ViewStyle;
}

/**
 * Icon-only action (menu, bell, search, filter, back). Always 44 × 44 pt.
 *
 * The badge uses `goldInk` behind white text (5.37 : 1). Brand gold `#C59620` behind
 * white text fails contrast (2.71 : 1), so it is not used here.
 */
export function IconButton({
  icon,
  label,
  onPress,
  variant = 'ghost',
  badge,
  disabled = false,
  iconSize = layout.iconSize,
  testID,
  style,
}: IconButtonProps) {
  const hasBadge = badge !== undefined && badge !== '' && badge !== 0;
  const badgeText = typeof badge === 'number' ? String(badge) : badge;
  const accessibleLabel = hasBadge ? `${label}, ${badgeText} new` : label;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibleLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [
        styles.base,
        variant === 'surface' ? styles.surface : null,
        { opacity: pressed && !disabled ? 0.6 : disabled ? 0.4 : 1 },
        style,
      ]}
    >
      <Icon name={icon} size={iconSize} color={brand.navy} />
      {hasBadge ? (
        <View style={styles.badge} accessible={false}>
          <AppText variant="overline" color={textColors.onDark} style={styles.badgeText}>
            {badgeText}
          </AppText>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    width: layout.touchTarget,
    height: layout.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.pill,
  },
  surface: {
    backgroundColor: surface.surface,
    borderWidth: 1,
    borderColor: surface.muted,
  },
  badge: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    minWidth: spacing.lg,
    height: spacing.lg,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: brand.goldInk,
  },
  badgeText: {
    letterSpacing: 0,
    textTransform: 'none',
  },
});
