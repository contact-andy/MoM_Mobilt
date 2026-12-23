import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { border, surface } from '@/constants/theme/colors';
import { componentRadii } from '@/constants/theme/radii';
import { shadows } from '@/constants/theme/shadows';
import { spacing, layout } from '@/constants/theme/spacing';

export type CardVariant = 'bordered' | 'elevated' | 'flat';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardProps {
  readonly children: ReactNode;
  readonly variant?: CardVariant;
  readonly padding?: CardPadding;
  /** Makes the whole card a single button. Avoid nesting other controls when set. */
  readonly onPress?: () => void;
  readonly accessibilityLabel?: string;
  readonly accessibilityHint?: string;
  readonly testID?: string;
  readonly style?: ViewStyle;
}

const paddings: Record<CardPadding, number> = {
  none: 0,
  sm: spacing.md,
  md: spacing.lg - spacing.xs,
  lg: layout.cardPadding,
};

/**
 * White surface for grouped content. `bordered` is the default from the approved
 * mockup: a hairline border with a restrained shadow.
 */
export function Card({
  children,
  variant = 'bordered',
  padding = 'lg',
  onPress,
  accessibilityLabel,
  accessibilityHint,
  testID,
  style,
}: CardProps) {
  const containerStyle: StyleProp<ViewStyle>[] = [
    styles.base,
    variant === 'bordered' ? styles.bordered : null,
    variant === 'elevated' ? shadows.raised : null,
    variant === 'bordered' ? shadows.card : null,
    { padding: paddings[padding] },
    style,
  ];

  if (!onPress) {
    return (
      <View style={containerStyle} testID={testID}>
        {children}
      </View>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [...containerStyle, { opacity: pressed ? 0.6 : 1 }]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: surface.surface,
    borderRadius: componentRadii.card,
  },
  bordered: {
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: border.default,
  },
});
