import { StyleSheet, View, type ViewStyle } from 'react-native';

import { text as textColors } from '@/constants/theme/colors';
import { radii } from '@/constants/theme/radii';
import { spacing } from '@/constants/theme/spacing';

import { AppText } from '../ui/AppText';

export type ChartLegendShape = 'dot' | 'line' | 'bar';

export interface ChartLegendItemProps {
  readonly label: string;
  /** Series colour. Must meet 3 : 1 against the surface (use `chart.series`). */
  readonly color: string;
  readonly shape?: ChartLegendShape;
  /** Optional value shown after the label, e.g. "1.48B (59.7%)". Pre-formatted. */
  readonly value?: string;
  readonly testID?: string;
}

/** One legend entry. The swatch is decorative; the label carries the meaning. */
export function ChartLegendItem({
  label,
  color,
  shape = 'dot',
  value,
  testID,
}: ChartLegendItemProps) {
  return (
    <View
      accessible
      accessibilityRole="text"
      accessibilityLabel={value ? `${label}: ${value}` : label}
      testID={testID}
      style={styles.item}
    >
      <View
        importantForAccessibility="no"
        accessibilityElementsHidden
        style={[styles.swatch, swatchShape(shape), { backgroundColor: color }]}
      />
      <View style={styles.text}>
        <AppText variant="bodySmall" color={textColors.secondary}>
          {label}
        </AppText>
        {value ? (
          <AppText variant="label" color={textColors.primary}>
            {value}
          </AppText>
        ) : null}
      </View>
    </View>
  );
}

function swatchShape(shape: ChartLegendShape): ViewStyle {
  if (shape === 'line') {
    return { width: spacing.xl, height: spacing.xxs, borderRadius: radii.pill };
  }
  if (shape === 'bar') {
    return { width: spacing.sm, height: spacing.lg, borderRadius: radii.xs };
  }
  return { width: spacing.sm, height: spacing.sm, borderRadius: radii.pill };
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    minHeight: spacing.xxl,
  },
  swatch: {
    marginTop: spacing.xs,
  },
  text: {
    flexShrink: 1,
  },
});
