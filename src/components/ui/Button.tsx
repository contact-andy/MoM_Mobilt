import { ActivityIndicator, Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

import { brand, surface, text as textColors, semantic } from '@/constants/theme/colors';
import { componentRadii } from '@/constants/theme/radii';
import { layout, spacing } from '@/constants/theme/spacing';
import type { IconName, SizeVariant } from '@/types/ui';

import { AppText } from './AppText';
import { Icon } from './Icon';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';

export interface ButtonProps {
  readonly label: string;
  readonly onPress: () => void;
  readonly variant?: ButtonVariant;
  readonly size?: SizeVariant;
  readonly icon?: IconName;
  readonly iconPosition?: 'leading' | 'trailing';
  readonly loading?: boolean;
  readonly disabled?: boolean;
  readonly fullWidth?: boolean;
  readonly accessibilityHint?: string;
  readonly testID?: string;
  readonly style?: ViewStyle;
}

export interface VariantStyle {
  readonly background: string;
  readonly foreground: string;
  readonly border: string | undefined;
}

/**
 * Foreground/background pairs. Each is verified by `src/components/ui/__tests__/contrast-pairs.test.ts`.
 * White on `goldInk` is 5.37 : 1 (decision D1). Brand gold `#C59620` never carries text.
 */
export const buttonVariantPalettes: Record<ButtonVariant, VariantStyle> = {
  primary: { background: brand.goldInk, foreground: textColors.onDark, border: undefined },
  secondary: { background: brand.navy, foreground: textColors.onDark, border: undefined },
  outline: { background: surface.surface, foreground: brand.goldInk, border: brand.goldInk },
  ghost: { background: 'transparent', foreground: brand.goldInk, border: undefined },
  danger: { background: semantic.danger, foreground: textColors.onDark, border: undefined },
};

/** Disabled text is exempt from WCAG contrast requirements, so `tertiary` is acceptable here. */
const disabledStyle: VariantStyle = {
  background: surface.muted,
  foreground: textColors.tertiary,
  border: undefined,
};

const heights: Record<SizeVariant, number> = {
  sm: layout.buttonHeightSmall,
  md: layout.buttonHeight,
  lg: layout.buttonHeight + spacing.sm,
};

const iconSizes: Record<SizeVariant, number> = { sm: 16, md: 18, lg: 20 };

/**
 * Primary action control. The `sm` size is visually shorter than the 44 pt touch
 * target, so `hitSlop` extends the pressable area to the minimum.
 */
export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'leading',
  loading = false,
  disabled = false,
  fullWidth = false,
  accessibilityHint,
  testID,
  style,
}: ButtonProps) {
  const isInert = disabled || loading;
  const palette = isInert ? disabledStyle : buttonVariantPalettes[variant];
  const height = heights[size];
  const hitSlop = Math.max(0, (layout.touchTarget - height) / 2);
  const iconColor = palette.foreground;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled, busy: loading }}
      disabled={isInert}
      onPress={onPress}
      hitSlop={hitSlop}
      testID={testID}
      style={({ pressed }) => [
        styles.base,
        {
          height,
          minWidth: layout.touchTarget,
          backgroundColor: palette.background,
          borderColor: palette.border ?? 'transparent',
          borderWidth: palette.border ? 1.5 : 0,
          paddingHorizontal: size === 'sm' ? spacing.md : spacing.xl,
          alignSelf: fullWidth ? 'stretch' : 'auto',
          opacity: pressed && !isInert ? 0.6 : 1,
        },
        style,
      ]}
    >
      <View style={styles.row}>
        {loading ? (
          <ActivityIndicator size="small" color={iconColor} />
        ) : icon && iconPosition === 'leading' ? (
          <Icon name={icon} size={iconSizes[size]} color={iconColor} />
        ) : null}
        <AppText variant={size === 'sm' ? 'label' : 'button'} color={palette.foreground}>
          {label}
        </AppText>
        {!loading && icon && iconPosition === 'trailing' ? (
          <Icon name={icon} size={iconSizes[size]} color={iconColor} />
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: componentRadii.button,
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
});
