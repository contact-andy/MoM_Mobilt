import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

import { brand, border, surface, text as textColors } from '@/constants/theme/colors';
import { componentRadii } from '@/constants/theme/radii';
import { layout, spacing } from '@/constants/theme/spacing';
import type { IconName } from '@/types/ui';

import { AppText } from './AppText';
import { Icon } from './Icon';

export interface ChipProps {
  readonly label: string;
  /** Selected state for filter chips. */
  readonly selected?: boolean;
  readonly onPress?: () => void;
  readonly icon?: IconName;
  /** Shows a trailing chevron, e.g. "This Month ⌄", to signal a dropdown. */
  readonly showChevron?: boolean;
  readonly disabled?: boolean;
  readonly accessibilityHint?: string;
  readonly testID?: string;
  readonly style?: ViewStyle;
}

/**
 * Compact filter or dropdown control. Selected filter chips use `goldInk` with white
 * text (5.37 : 1). Non-interactive chips (no `onPress`) render without a button role.
 */
export function Chip({
  label,
  selected = false,
  onPress,
  icon,
  showChevron = false,
  disabled = false,
  accessibilityHint,
  testID,
  style,
}: ChipProps) {
  const foreground = selected ? textColors.onDark : textColors.primary;
  const iconColor = selected ? textColors.onDark : brand.navy;
  const content = (
    <View style={styles.row}>
      {icon ? <Icon name={icon} size={14} color={iconColor} /> : null}
      <AppText variant="label" color={foreground}>
        {label}
      </AppText>
      {showChevron ? <Icon name="chevron-down" size={14} color={iconColor} /> : null}
    </View>
  );

  const chipStyle = [
    styles.base,
    selected ? styles.selected : styles.idle,
    disabled ? styles.disabled : null,
    style,
  ];

  if (!onPress) {
    return <View style={chipStyle}>{content}</View>;
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      hitSlop={spacing.xs}
      testID={testID}
      style={({ pressed }) => [chipStyle, { opacity: pressed && !disabled ? 0.6 : 1 }]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: layout.buttonHeightSmall,
    paddingHorizontal: spacing.md,
    borderRadius: componentRadii.chip,
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  idle: {
    backgroundColor: surface.surface,
    borderWidth: 1,
    borderColor: border.default,
  },
  selected: {
    backgroundColor: brand.goldInk,
    borderWidth: 1,
    borderColor: brand.goldInk,
  },
  disabled: {
    opacity: 0.5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
});
