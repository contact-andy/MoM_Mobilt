import { Platform, type ViewStyle } from 'react-native';

import { brand } from './colors';

/**
 * Elevation tokens.
 *
 * `docs/ui-ux-guidelines.md` §6 asks for "light border or restrained shadow". Each level
 * maps to an iOS shadow and an Android elevation so the look is consistent across
 * platforms. Shadows are tinted with the brand navy rather than neutral black.
 */

type ShadowLevel = 'none' | 'card' | 'raised' | 'overlay';

const iosShadow = (
  offsetY: number,
  radius: number,
  opacity: number,
): Pick<ViewStyle, 'shadowColor' | 'shadowOffset' | 'shadowOpacity' | 'shadowRadius'> => ({
  shadowColor: brand.navy,
  shadowOffset: { width: 0, height: offsetY },
  shadowOpacity: opacity,
  shadowRadius: radius,
});

export const shadows: Record<ShadowLevel, ViewStyle> = {
  none: {},
  card: Platform.select<ViewStyle>({
    ios: iosShadow(2, 8, 0.06),
    default: { elevation: 1, shadowColor: brand.navy },
  }) as ViewStyle,
  raised: Platform.select<ViewStyle>({
    ios: iosShadow(6, 18, 0.1),
    default: { elevation: 4, shadowColor: brand.navy },
  }) as ViewStyle,
  overlay: Platform.select<ViewStyle>({
    ios: iosShadow(12, 32, 0.18),
    default: { elevation: 12, shadowColor: brand.navy },
  }) as ViewStyle,
};

export type ShadowToken = ShadowLevel;
