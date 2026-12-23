import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { border, brand, semantic, surface, text as textColors } from '@/constants/theme/colors';
import { componentRadii } from '@/constants/theme/radii';
import { layout, spacing } from '@/constants/theme/spacing';
import { textStyles } from '@/constants/theme/typography';
import type { IconName } from '@/types/ui';

import { AppText } from './AppText';
import { Icon } from './Icon';

export type TextFieldVariant = 'underline' | 'boxed';

export interface TextFieldProps {
  readonly label: string;
  readonly value: string;
  readonly onChangeText: (value: string) => void;
  readonly placeholder?: string;
  readonly helperText?: string;
  /** Error message. When set, the field is announced as invalid and the message is shown. */
  readonly error?: string;
  /** `underline` matches the approved mockup; `boxed` is for dense forms. */
  readonly variant?: TextFieldVariant;
  readonly leftIcon?: IconName;
  /** Masks the value and shows a show/hide toggle. */
  readonly secure?: boolean;
  readonly disabled?: boolean;
  readonly autoCapitalize?: TextInputProps['autoCapitalize'];
  readonly autoComplete?: TextInputProps['autoComplete'];
  readonly keyboardType?: TextInputProps['keyboardType'];
  readonly returnKeyType?: TextInputProps['returnKeyType'];
  readonly onSubmitEditing?: TextInputProps['onSubmitEditing'];
  readonly testID?: string;
}

/**
 * Labelled text input with helper and error text.
 *
 * Contrast notes: the underline uses `border.strong` (3.61 : 1) because it is the only
 * visual boundary of the control (WCAG 1.4.11). The mockup's lighter `border.default`
 * is decorative only and is not used for control boundaries.
 */
export function TextField({
  label,
  value,
  onChangeText,
  placeholder,
  helperText,
  error,
  variant = 'underline',
  leftIcon,
  secure = false,
  disabled = false,
  autoCapitalize = 'none',
  autoComplete,
  keyboardType,
  returnKeyType,
  onSubmitEditing,
  testID,
}: TextFieldProps) {
  const [focused, setFocused] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const hasError = typeof error === 'string' && error.length > 0;
  const describedBy = hasError ? error : helperText;

  const boundaryColor = hasError ? semantic.danger : focused ? brand.goldInk : border.strong;
  const boundaryWidth = focused || hasError ? 2 : 1.5;

  return (
    <View style={styles.wrapper}>
      <AppText variant="label" color={textColors.primary} accessibilityRole="text">
        {label}
      </AppText>
      <View
        style={[
          styles.field,
          variant === 'boxed' ? styles.boxed : styles.underline,
          variant === 'boxed'
            ? { borderColor: boundaryColor, borderWidth: boundaryWidth }
            : { borderBottomColor: boundaryColor, borderBottomWidth: boundaryWidth },
          disabled ? styles.disabled : null,
        ]}
      >
        {leftIcon ? (
          <Icon name={leftIcon} size={layout.iconSize} color={textColors.secondary} />
        ) : null}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={textColors.secondary}
          editable={!disabled}
          secureTextEntry={secure && !revealed}
          autoCapitalize={autoCapitalize}
          autoComplete={autoComplete}
          keyboardType={keyboardType}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          accessibilityLabel={label}
          accessibilityHint={describedBy}
          accessibilityState={{ disabled }}
          aria-invalid={hasError}
          testID={testID}
          style={[styles.input, textStyles.body, { color: textColors.primary }]}
        />
        {secure ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={revealed ? 'Hide password' : 'Show password'}
            onPress={() => setRevealed((r) => !r)}
            disabled={disabled}
            hitSlop={spacing.sm}
            style={styles.toggle}
          >
            <Icon
              name={revealed ? 'eye-off-outline' : 'eye-outline'}
              size={layout.iconSize}
              color={textColors.secondary}
            />
          </Pressable>
        ) : null}
      </View>
      {hasError ? (
        <AppText variant="caption" color={semantic.dangerText} accessibilityLiveRegion="polite">
          {error}
        </AppText>
      ) : helperText ? (
        <AppText variant="caption" color={textColors.secondary}>
          {helperText}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs,
  },
  field: {
    minHeight: layout.inputHeight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  underline: {
    paddingHorizontal: spacing.xxs,
  },
  boxed: {
    paddingHorizontal: spacing.md,
    borderRadius: componentRadii.input,
    backgroundColor: surface.surface,
  },
  input: {
    flex: 1,
    minHeight: layout.inputHeight,
    paddingVertical: spacing.sm,
  },
  toggle: {
    width: layout.iconTile - spacing.sm,
    height: layout.iconTile - spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
});
