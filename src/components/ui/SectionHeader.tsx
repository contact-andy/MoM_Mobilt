import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

import { brand, text as textColors } from '@/constants/theme/colors';
import { layout, spacing } from '@/constants/theme/spacing';

import { AppText } from './AppText';

export interface SectionHeaderProps {
  readonly title: string;
  readonly subtitle?: string;
  /** Right-hand link, e.g. "View all". */
  readonly actionLabel?: string;
  readonly onActionPress?: () => void;
  readonly testID?: string;
  readonly style?: ViewStyle;
}

/**
 * Section title with an optional right-hand action. The action is a textual link in
 * `goldInk` (5.37 : 1), never brand gold.
 */
export function SectionHeader({
  title,
  subtitle,
  actionLabel,
  onActionPress,
  testID,
  style,
}: SectionHeaderProps) {
  const hasAction = Boolean(actionLabel && onActionPress);
  return (
    <View style={[styles.row, style]} testID={testID}>
      <View style={styles.titleBlock}>
        <AppText variant="sectionTitle" color={textColors.primary} accessibilityRole="header">
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="caption" color={textColors.secondary}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {hasAction ? (
        <Pressable
          accessibilityRole="link"
          accessibilityLabel={`${actionLabel} ${title}`}
          onPress={onActionPress}
          hitSlop={spacing.sm}
          style={({ pressed }) => [styles.action, { opacity: pressed ? 0.6 : 1 }]}
        >
          <AppText variant="label" color={brand.goldInk}>
            {actionLabel}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    minHeight: layout.buttonHeightSmall,
  },
  titleBlock: {
    flexShrink: 1,
    gap: spacing.xxs,
  },
  action: {
    minHeight: layout.touchTarget,
    justifyContent: 'center',
  },
});
