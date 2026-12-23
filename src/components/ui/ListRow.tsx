import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

import { text as textColors } from '@/constants/theme/colors';
import { layout, spacing } from '@/constants/theme/spacing';
import type { IconName, Tone } from '@/types/ui';

import { AppText } from './AppText';
import { Icon } from './Icon';
import { IconTile } from './IconTile';

export interface ListRowProps {
  readonly title: string;
  readonly description?: string;
  /** Leading icon in a tinted tile. */
  readonly icon?: IconName;
  readonly iconTone?: Tone;
  /** Trailing content, e.g. a count or badge. Replaces the chevron when provided. */
  readonly trailing?: ReactNode;
  readonly showChevron?: boolean;
  readonly onPress?: () => void;
  readonly accessibilityHint?: string;
  readonly testID?: string;
  readonly style?: ViewStyle;
}

/**
 * Icon, title and description with optional trailing content. Used by the More screen
 * and by simple lists such as licence types. Rows with `onPress` are buttons with a
 * minimum 44 pt height.
 */
export function ListRow({
  title,
  description,
  icon,
  iconTone = 'gold',
  trailing,
  showChevron,
  onPress,
  accessibilityHint,
  testID,
  style,
}: ListRowProps) {
  const chevron = showChevron ?? Boolean(onPress);

  const content = (
    <View style={styles.row}>
      {icon ? <IconTile icon={icon} tone={iconTone} size={layout.iconTile} /> : null}
      <View style={styles.textBlock}>
        <AppText variant="label" color={textColors.primary} numberOfLines={2}>
          {title}
        </AppText>
        {description ? (
          <AppText variant="bodySmall" color={textColors.secondary}>
            {description}
          </AppText>
        ) : null}
      </View>
      {trailing ??
        (chevron ? (
          <Icon name="chevron-forward" size={layout.iconSize} color={textColors.secondary} />
        ) : null)}
    </View>
  );

  if (!onPress) {
    return (
      <View style={[styles.container, style]} testID={testID}>
        {content}
      </View>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={description ? `${title}, ${description}` : title}
      accessibilityHint={accessibilityHint}
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [styles.container, style, { opacity: pressed ? 0.6 : 1 }]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: layout.touchTarget,
    paddingVertical: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  textBlock: {
    flex: 1,
    gap: spacing.xxs,
  },
});
