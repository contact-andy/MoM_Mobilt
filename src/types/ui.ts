import type { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';

/**
 * Shared UI type vocabulary.
 *
 * These unions are the only permitted way to express variants, so every component
 * accepts the same names for the same meaning.
 */

/** Semantic tone for status, feedback and badges. Colour is never the only cue. */
export type Tone = 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'gold';

/** Size scale shared by buttons, badges and chips. */
export type SizeVariant = 'sm' | 'md' | 'lg';

/** Icon names from the Ionicons glyph map (the single icon set in use). */
export type IconName = ComponentProps<typeof Ionicons>['name'];
