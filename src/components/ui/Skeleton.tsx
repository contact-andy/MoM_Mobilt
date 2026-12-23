import { useEffect, useState } from 'react';
import { Animated, StyleSheet, type ViewStyle } from 'react-native';

import { surface } from '@/constants/theme/colors';
import { componentRadii } from '@/constants/theme/radii';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export interface SkeletonProps {
  readonly width?: ViewStyle['width'];
  readonly height?: number;
  readonly radius?: number;
  readonly testID?: string;
  readonly style?: ViewStyle;
}

/**
 * Placeholder block for content that is loading. It pulses unless the OS requests reduced
 * motion, in which case it renders static. Decorative, so it is hidden from assistive
 * technology; the surrounding `LoadingState` announces the loading status.
 */
export function Skeleton({
  width = '100%',
  height = 16,
  radius = componentRadii.button,
  testID,
  style,
}: SkeletonProps) {
  const reducedMotion = useReducedMotion();
  const [opacity] = useState(() => new Animated.Value(0.5));

  useEffect(() => {
    if (reducedMotion) {
      opacity.setValue(0.6);
      return undefined;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.5, duration: 700, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [opacity, reducedMotion]);

  return (
    <Animated.View
      testID={testID}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      style={[styles.block, { width, height, borderRadius: radius, opacity }, style]}
    />
  );
}

const styles = StyleSheet.create({
  block: {
    backgroundColor: surface.muted,
  },
});
