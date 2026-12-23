import { StyleSheet, View, type ViewStyle } from 'react-native';

import { text as textColors } from '@/constants/theme/colors';
import { layout, spacing } from '@/constants/theme/spacing';
import { tonePalettes } from '@/constants/theme/tones';
import type { IconName, Tone } from '@/types/ui';
import { joinAccessibleParts } from '@/utils/a11y';

import { AppText } from './AppText';
import { Card } from './Card';
import { Icon } from './Icon';
import { IconTile } from './IconTile';

export type MetricDirection = 'up' | 'down' | 'flat';
export type MetricSize = 'regular' | 'compact';

export interface MetricCardProps {
  readonly label: string;
  /** Pre-formatted value, e.g. "2.48B" or "91%". Formatting is the caller's responsibility. */
  readonly value: string;
  /** Pre-formatted change, e.g. "8.6%". Omit when there is no comparison. */
  readonly delta?: string;
  readonly deltaDirection?: MetricDirection;
  /**
   * Colour of the delta. Defaults from the direction: up → success, down → danger,
   * flat → neutral. Set explicitly when "up" is bad (e.g. overdue reports).
   */
  readonly deltaTone?: Tone;
  readonly caption?: string;
  readonly icon?: IconName;
  readonly iconTone?: Tone;
  /** `compact` reduces padding and value size for narrow phones (decision D9). */
  readonly size?: MetricSize;
  readonly onPress?: () => void;
  readonly testID?: string;
  readonly style?: ViewStyle;
}

const arrows: Record<MetricDirection, IconName> = {
  up: 'arrow-up',
  down: 'arrow-down',
  flat: 'remove',
};

const defaultDeltaTone: Record<MetricDirection, Tone> = {
  up: 'success',
  down: 'danger',
  flat: 'neutral',
};

const directionWords: Record<MetricDirection, string> = {
  up: 'up',
  down: 'down',
  flat: 'no change',
};

/**
 * KPI card: label, large value, optional delta and a gold icon tile, per the approved
 * mockup. The delta carries an arrow glyph and text, so direction is never conveyed by
 * colour alone.
 */
export function MetricCard({
  label,
  value,
  delta,
  deltaDirection = 'flat',
  deltaTone,
  caption,
  icon,
  iconTone = 'gold',
  size = 'regular',
  onPress,
  testID,
  style,
}: MetricCardProps) {
  const compact = size === 'compact';
  const deltaColor = tonePalettes[deltaTone ?? defaultDeltaTone[deltaDirection]].text;
  const accessibleLabel = joinAccessibleParts([
    label,
    value,
    delta ? `${directionWords[deltaDirection]} ${delta}` : undefined,
    caption,
  ]);

  return (
    <Card
      padding={compact ? 'md' : 'lg'}
      onPress={onPress}
      accessibilityLabel={onPress ? accessibleLabel : undefined}
      testID={testID}
      style={style}
    >
      <View accessible={!onPress} accessibilityLabel={onPress ? undefined : accessibleLabel}>
        <View style={styles.topRow}>
          <View style={styles.textBlock}>
            <AppText variant="bodySmall" color={textColors.secondary} numberOfLines={2}>
              {label}
            </AppText>
            <AppText
              variant={compact ? 'heading' : 'kpiValue'}
              color={textColors.primary}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {value}
            </AppText>
          </View>
          {icon ? (
            <IconTile
              icon={icon}
              tone={iconTone}
              size={compact ? layout.iconTile - spacing.sm : layout.iconTile}
            />
          ) : null}
        </View>
        {delta || caption ? (
          <View style={styles.deltaRow}>
            {delta ? (
              <>
                <Icon name={arrows[deltaDirection]} size={12} color={deltaColor} />
                <AppText variant="label" color={deltaColor}>
                  {delta}
                </AppText>
              </>
            ) : null}
            {caption ? (
              <AppText variant="caption" color={textColors.secondary}>
                {caption}
              </AppText>
            ) : null}
          </View>
        ) : null}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  textBlock: {
    flex: 1,
    gap: spacing.xs,
  },
  deltaRow: {
    marginTop: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
});
