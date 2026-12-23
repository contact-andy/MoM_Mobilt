import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

import { radii } from '@/constants/theme/radii';
import { layout, spacing } from '@/constants/theme/spacing';
import { tonePalettes } from '@/constants/theme/tones';
import type { IconName, Tone } from '@/types/ui';

import { AppText } from './AppText';
import { Icon } from './Icon';

export interface BannerProps {
  readonly tone?: Tone;
  readonly title: string;
  readonly message?: string;
  readonly actionLabel?: string;
  readonly onActionPress?: () => void;
  /** Overrides the default icon for the tone. */
  readonly icon?: IconName;
  readonly testID?: string;
  readonly style?: ViewStyle;
}

const defaultIcons: Record<Tone, IconName> = {
  success: 'checkmark-circle',
  warning: 'warning',
  danger: 'alert-circle',
  info: 'information-circle',
  neutral: 'information-circle-outline',
  gold: 'star',
};

/**
 * Inline contextual message. Colour is reinforced by an icon and a text title, so the
 * tone is never conveyed by colour alone.
 */
export function Banner({
  tone = 'info',
  title,
  message,
  actionLabel,
  onActionPress,
  icon,
  testID,
  style,
}: BannerProps) {
  const palette = tonePalettes[tone];
  const isUrgent = tone === 'danger' || tone === 'warning';
  const hasAction = Boolean(actionLabel && onActionPress);
  return (
    <View testID={testID} style={[styles.container, { backgroundColor: palette.soft }, style]}>
      <Icon name={icon ?? defaultIcons[tone]} size={layout.iconSize} color={palette.glyph} />
      <View style={styles.body}>
        <AppText
          variant="label"
          color={palette.text}
          accessibilityRole={isUrgent ? 'alert' : 'summary'}
          accessibilityLiveRegion={isUrgent ? 'assertive' : 'polite'}
        >
          {title}
        </AppText>
        {message ? (
          <AppText variant="bodySmall" color={palette.text}>
            {message}
          </AppText>
        ) : null}
        {hasAction ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={actionLabel}
            onPress={onActionPress}
            hitSlop={spacing.sm}
            style={styles.action}
          >
            <AppText variant="label" color={palette.text}>
              {actionLabel}
            </AppText>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radii.lg,
  },
  body: {
    flex: 1,
    gap: spacing.xxs,
  },
  action: {
    alignSelf: 'flex-start',
    minHeight: spacing.xxl,
    justifyContent: 'center',
    paddingTop: spacing.xs,
  },
});
