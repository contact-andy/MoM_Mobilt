import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { brand } from '@/constants/theme/colors';
import { spacing } from '@/constants/theme/spacing';

export type GradientVariant = 'gold' | 'navy';

export interface GradientSurfaceProps {
  readonly children?: ReactNode;
  /** `gold` for brand hero panels (login, revenue hero); `navy` for drawer-style surfaces. */
  readonly variant?: GradientVariant;
  readonly padding?: number;
  readonly testID?: string;
  readonly style?: ViewStyle;
}

const gradients: Record<GradientVariant, readonly [string, string]> = {
  gold: [brand.goldGradient[0], brand.goldGradient[1]],
  navy: [brand.navySurface, brand.navy],
};

/**
 * Brand gradient surface. Only the gradient stops come from tokens. Text placed on it
 * must use `text.onDark` (white): ≥ 5.37 : 1 on both gold stops and 17 : 1 on navy.
 */
export function GradientSurface({
  children,
  variant = 'gold',
  padding = spacing.xl,
  testID,
  style,
}: GradientSurfaceProps) {
  return (
    <View testID={testID} style={[styles.container, style]}>
      <LinearGradient
        colors={gradients[variant]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={{ padding }}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
});
