import { StyleSheet, View, type ViewStyle } from 'react-native';

import { componentRadii } from '@/constants/theme/radii';
import { layout } from '@/constants/theme/spacing';
import { tonePalettes } from '@/constants/theme/tones';
import type { IconName, Tone } from '@/types/ui';

import { Icon } from './Icon';

export interface IconTileProps {
  readonly icon: IconName;
  /** Tint family. Defaults to `gold`, the dominant tile colour in the approved mockup. */
  readonly tone?: Tone;
  /** Tile diameter in points. */
  readonly size?: number;
  /** Glyph size. Defaults to 55 % of the tile. */
  readonly iconSize?: number;
  /** Accessible description of the tile's meaning, if it carries information. */
  readonly label?: string;
  readonly style?: ViewStyle;
}

/**
 * Rounded-square tinted icon container. The glyph uses the tone's `glyph` role on
 * `soft`, which matches the approved mockup's KPI tiles.
 */
export function IconTile({
  icon,
  tone = 'gold',
  size = layout.iconTile,
  iconSize,
  label,
  style,
}: IconTileProps) {
  const palette = tonePalettes[tone];
  return (
    <View
      style={[styles.tile, { width: size, height: size, backgroundColor: palette.soft }, style]}
    >
      <Icon
        name={icon}
        size={iconSize ?? Math.round(size * 0.55)}
        color={palette.glyph}
        label={label}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: componentRadii.tile,
  },
});
