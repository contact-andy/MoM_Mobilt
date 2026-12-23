import { StyleSheet, View, type ViewStyle } from 'react-native';

import { componentRadii } from '@/constants/theme/radii';
import { spacing } from '@/constants/theme/spacing';
import { tonePalettes } from '@/constants/theme/tones';
import type { SizeVariant, Tone } from '@/types/ui';

import { AppText } from './AppText';

export interface StatusBadgeProps {
  /** Always shown. Status is never conveyed by colour alone. */
  readonly label: string;
  readonly tone?: Tone;
  /** Adds a leading dot in the tone's base colour. Decorative. */
  readonly dot?: boolean;
  readonly size?: Exclude<SizeVariant, 'lg'>;
  readonly testID?: string;
  readonly style?: ViewStyle;
}

/** Pill status label with tinted background and readable text. */
export function StatusBadge({
  label,
  tone = 'neutral',
  dot = false,
  size = 'md',
  testID,
  style,
}: StatusBadgeProps) {
  const palette = tonePalettes[tone];
  return (
    <View
      accessible
      accessibilityRole="text"
      accessibilityLabel={`Status: ${label}`}
      testID={testID}
      style={[
        styles.base,
        size === 'sm' ? styles.small : styles.medium,
        { backgroundColor: palette.soft },
        style,
      ]}
    >
      {dot ? (
        <View
          importantForAccessibility="no"
          accessibilityElementsHidden
          style={[styles.dot, { backgroundColor: palette.base }]}
        />
      ) : null}
      <AppText
        variant={size === 'sm' ? 'overline' : 'label'}
        color={palette.text}
        style={styles.text}
      >
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: componentRadii.badge,
    gap: spacing.xs,
  },
  small: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
  },
  medium: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  dot: {
    width: spacing.sm,
    height: spacing.sm,
    borderRadius: componentRadii.badge,
  },
  text: {
    textTransform: 'none',
    letterSpacing: 0,
  },
});
