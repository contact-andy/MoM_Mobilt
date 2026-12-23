import { StyleSheet, View, type ViewStyle } from 'react-native';

import { surface, text as textColors } from '@/constants/theme/colors';
import { radii } from '@/constants/theme/radii';
import { spacing } from '@/constants/theme/spacing';
import { tonePalettes } from '@/constants/theme/tones';
import type { Tone } from '@/types/ui';

import { AppText } from './AppText';

export interface ProgressBarProps {
  /** Fraction between 0 and 1. Values outside the range are clamped. */
  readonly progress: number;
  /**
   * Fill tone. The fill uses the palette's `text` role (≥ 4.5 : 1 on white), so the bar
   * always meets the 3 : 1 non-text contrast requirement against its track.
   */
  readonly tone?: Tone;
  readonly label?: string;
  /** Right-aligned value, e.g. "31.5%". Also used as the accessible value. */
  readonly valueLabel?: string;
  readonly height?: number;
  readonly style?: ViewStyle;
}

/** Horizontal progress bar with an optional label and value. */
export function ProgressBar({
  progress,
  tone = 'gold',
  label,
  valueLabel,
  height = spacing.sm,
  style,
}: ProgressBarProps) {
  const clamped = Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 0));
  const percent = Math.round(clamped * 100);
  const fill = tonePalettes[tone].text;

  return (
    <View style={[styles.wrapper, style]}>
      {label || valueLabel ? (
        <View style={styles.header}>
          {label ? (
            <AppText variant="label" color={textColors.primary} style={styles.flex}>
              {label}
            </AppText>
          ) : null}
          {valueLabel ? (
            <AppText variant="label" color={textColors.primary}>
              {valueLabel}
            </AppText>
          ) : null}
        </View>
      ) : null}
      <View
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={label}
        accessibilityValue={{ min: 0, max: 100, now: percent, text: valueLabel ?? `${percent}%` }}
        style={[
          styles.track,
          { height, borderRadius: radii.pill, backgroundColor: surface.sunken },
        ]}
      >
        <View
          style={[
            styles.fill,
            { width: `${percent}%`, height, borderRadius: radii.pill, backgroundColor: fill },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  flex: {
    flex: 1,
  },
  track: {
    width: '100%',
    overflow: 'hidden',
  },
  fill: {
    minWidth: 0,
  },
});
