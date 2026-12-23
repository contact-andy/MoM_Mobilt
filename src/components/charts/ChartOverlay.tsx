import { StyleSheet, View } from 'react-native';

import { surface } from '@/constants/theme/colors';

import { EmptyState, ErrorState, LoadingState } from '../ui/state/StateViews';

export type ChartOverlayState = 'loading' | 'empty' | 'error';

export interface ChartOverlayProps {
  readonly state: ChartOverlayState;
  readonly message?: string;
  readonly onRetry?: () => void;
  readonly testID?: string;
}

/**
 * Covers a chart body while data is loading, empty or failed. The chart's textual
 * summary remains available to screen readers underneath.
 */
export function ChartOverlay({ state, message, onRetry, testID }: ChartOverlayProps) {
  return (
    <View style={styles.layer} testID={testID}>
      {state === 'loading' ? (
        <LoadingState message={message ?? 'Loading chart…'} />
      ) : state === 'empty' ? (
        <EmptyState title="No data for this period" message={message} />
      ) : (
        <ErrorState title="Chart unavailable" message={message} onRetry={onRetry} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  layer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: surface.surface,
    justifyContent: 'center',
  },
});
