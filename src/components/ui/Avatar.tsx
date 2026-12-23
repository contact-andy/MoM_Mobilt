import { StyleSheet, View, type ViewStyle } from 'react-native';

import { brand, text as textColors } from '@/constants/theme/colors';
import { radii } from '@/constants/theme/radii';
import { layout } from '@/constants/theme/spacing';

import { AppText } from './AppText';

export interface AvatarProps {
  /** One or two characters, e.g. "H" for "Higher Officer". */
  readonly initials: string;
  readonly size?: number;
  /** Accessible name of the person or account. */
  readonly label?: string;
  readonly style?: ViewStyle;
}

/**
 * Circular initials avatar. Uses `goldInk` behind white text (5.37 : 1) rather than brand
 * gold, which would fail contrast with white.
 */
export function Avatar({ initials, size = layout.iconTile + 8, label, style }: AvatarProps) {
  const text = initials.trim().slice(0, 2).toUpperCase();
  return (
    <View
      accessible={Boolean(label)}
      accessibilityRole={label ? 'image' : undefined}
      accessibilityLabel={label}
      importantForAccessibility={label ? 'yes' : 'no-hide-descendants'}
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: radii.pill, backgroundColor: brand.goldInk },
        style,
      ]}
    >
      <AppText variant="subheading" color={textColors.onDark} style={{ fontSize: size * 0.4 }}>
        {text}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
