import { StyleSheet, View, type ViewStyle } from 'react-native';

import { border } from '@/constants/theme/colors';

export interface DividerProps {
  readonly orientation?: 'horizontal' | 'vertical';
  /** Inset from the start edge, in points. */
  readonly inset?: number;
  readonly color?: string;
  readonly style?: ViewStyle;
}

/** Hairline separator. Decorative, so it is hidden from assistive technology. */
export function Divider({
  orientation = 'horizontal',
  inset = 0,
  color = border.default,
  style,
}: DividerProps) {
  const isHorizontal = orientation === 'horizontal';
  return (
    <View
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      style={[
        isHorizontal
          ? { height: StyleSheet.hairlineWidth, marginLeft: inset, backgroundColor: color }
          : { width: StyleSheet.hairlineWidth, alignSelf: 'stretch', backgroundColor: color },
        style,
      ]}
    />
  );
}
