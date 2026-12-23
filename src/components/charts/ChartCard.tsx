import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { text as textColors } from '@/constants/theme/colors';
import { spacing } from '@/constants/theme/spacing';

import { AppText } from '../ui/AppText';
import { Card } from '../ui/Card';
import { SectionHeader } from '../ui/SectionHeader';

import { ChartOverlay, type ChartOverlayState } from './ChartOverlay';

export interface ChartCardProps {
  readonly title: string;
  readonly subtitle?: string;
  /** Right-hand link, e.g. "View all" or a period selector label. */
  readonly actionLabel?: string;
  readonly onActionPress?: () => void;
  /** Legend node, usually a `ChartLegend`. */
  readonly legend?: ReactNode;
  /**
   * Plain-language summary of the chart for screen readers and for users who cannot
   * read the plot, e.g. "Revenue rose from 1.9B to 2.5B over six months."
   */
  readonly summary?: string;
  /** Body height in points. The caller supplies the plot inside `children`. */
  readonly height?: number;
  /** Replaces the body with a loading, empty or error state. */
  readonly overlay?: ChartOverlayState;
  readonly overlayMessage?: string;
  readonly onRetry?: () => void;
  /** The plot itself. No chart library is bundled in Phase 1 (see Open Question Q3). */
  readonly children?: ReactNode;
  readonly testID?: string;
  readonly style?: ViewStyle;
}

/**
 * Container for a chart: title, action, legend, plot body, optional state overlay and a
 * textual summary. Renders no plot itself, so the charting library can be chosen later
 * without changing this API.
 */
export function ChartCard({
  title,
  subtitle,
  actionLabel,
  onActionPress,
  legend,
  summary,
  height = 180,
  overlay,
  overlayMessage,
  onRetry,
  children,
  testID,
  style,
}: ChartCardProps) {
  return (
    <Card padding="lg" style={style} testID={testID}>
      <SectionHeader
        title={title}
        subtitle={subtitle}
        actionLabel={actionLabel}
        onActionPress={onActionPress}
      />
      {legend ? <View style={styles.legend}>{legend}</View> : null}
      <View style={[styles.body, { height }]}>
        {children}
        {overlay ? (
          <ChartOverlay state={overlay} message={overlayMessage} onRetry={onRetry} />
        ) : null}
      </View>
      {summary ? (
        <AppText variant="caption" color={textColors.secondary}>
          {summary}
        </AppText>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  legend: {
    marginTop: spacing.md,
  },
  body: {
    marginTop: spacing.md,
    width: '100%',
    position: 'relative',
  },
});
