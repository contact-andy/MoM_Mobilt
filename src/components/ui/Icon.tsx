import { Ionicons } from '@expo/vector-icons';

import { text as textColors } from '@/constants/theme/colors';
import type { IconName } from '@/types/ui';

export interface IconProps {
  readonly name: IconName;
  readonly size?: number;
  readonly color?: string;
  /**
   * Accessible description. Omit for purely decorative icons, which are hidden from
   * assistive technology.
   */
  readonly label?: string;
}

/**
 * Icon wrapper over `@expo/vector-icons` (Ionicons). Screens import this component,
 * never the icon font directly.
 */
export function Icon({ name, size = 20, color = textColors.primary, label }: IconProps) {
  const isLabelled = typeof label === 'string' && label.trim().length > 0;
  return (
    <Ionicons
      name={name}
      size={size}
      color={color}
      accessible={isLabelled}
      accessibilityLabel={isLabelled ? label : undefined}
      importantForAccessibility={isLabelled ? 'yes' : 'no-hide-descendants'}
      accessibilityElementsHidden={!isLabelled}
    />
  );
}
