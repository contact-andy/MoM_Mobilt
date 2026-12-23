import { StyleSheet, View, type ViewStyle } from 'react-native';

import { spacing } from '@/constants/theme/spacing';

import { ChartLegendItem, type ChartLegendItemProps } from './ChartLegendItem';

export interface ChartLegendProps {
  readonly items: readonly ChartLegendItemProps[];
  /** Accessible name for the legend group, e.g. "Revenue breakdown legend". */
  readonly accessibilityLabel?: string;
  readonly style?: ViewStyle;
}

/** Wrapping row of legend entries, safe for narrow phones. */
export function ChartLegend({ items, accessibilityLabel, style }: ChartLegendProps) {
  return (
    <View accessibilityLabel={accessibilityLabel} style={[styles.legend, style]}>
      {items.map((item) => (
        <ChartLegendItem key={item.label} {...item} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
});
