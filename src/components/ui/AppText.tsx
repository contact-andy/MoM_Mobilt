import type { ReactNode } from 'react';
import { StyleSheet, Text, type TextProps, type TextStyle } from 'react-native';

import { text as textColors } from '@/constants/theme/colors';
import { textStyles, type TextVariant } from '@/constants/theme/typography';

/**
 * Largest multiplier applied to OS font scaling (decision D7). Beyond this the layout
 * truncates rather than reflowing unpredictably.
 */
export const MAX_FONT_SIZE_MULTIPLIER = 1.3;

export interface AppTextProps extends Omit<TextProps, 'style'> {
  readonly variant?: TextVariant;
  /** Text colour. Defaults to `text.primary`. */
  readonly color?: string;
  readonly align?: TextStyle['textAlign'];
  readonly style?: TextStyle;
  readonly children?: ReactNode;
}

/**
 * The only text primitive. Screens choose a `variant` instead of setting `fontSize`
 * or `color` directly.
 */
export function AppText({
  variant = 'body',
  color = textColors.primary,
  align,
  style,
  maxFontSizeMultiplier = MAX_FONT_SIZE_MULTIPLIER,
  children,
  ...rest
}: AppTextProps) {
  return (
    <Text
      {...rest}
      maxFontSizeMultiplier={maxFontSizeMultiplier}
      style={StyleSheet.flatten([
        textStyles[variant],
        { color },
        align ? { textAlign: align } : null,
        style,
      ])}
    >
      {children}
    </Text>
  );
}
