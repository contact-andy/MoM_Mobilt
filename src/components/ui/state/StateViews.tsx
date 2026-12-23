import { ActivityIndicator, StyleSheet, View, type ViewStyle } from 'react-native';

import { brand, text as textColors } from '@/constants/theme/colors';
import { layout, spacing } from '@/constants/theme/spacing';
import type { IconName } from '@/types/ui';

import { AppText } from '../AppText';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { Skeleton } from '../Skeleton';

export interface LoadingStateProps {
  readonly message?: string;
  /** Renders placeholder lines instead of a spinner. Useful for list and card skeletons. */
  readonly skeletonLines?: number;
  readonly testID?: string;
  readonly style?: ViewStyle;
}

/**
 * Loading placeholder. Announced to screen readers as a progress region so users know
 * content is on its way. Avoids blank screens during API loading.
 */
export function LoadingState({
  message = 'Loading…',
  skeletonLines,
  testID,
  style,
}: LoadingStateProps) {
  if (skeletonLines && skeletonLines > 0) {
    return (
      <View
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={message}
        testID={testID}
        style={[styles.stack, style]}
      >
        {Array.from({ length: skeletonLines }, (_, index) => (
          <Skeleton key={index} height={index === 0 ? 20 : 14} width={index % 2 ? '70%' : '100%'} />
        ))}
      </View>
    );
  }

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={message}
      testID={testID}
      style={[styles.centred, style]}
    >
      <ActivityIndicator size="large" color={brand.goldInk} />
      <AppText variant="bodySmall" color={textColors.secondary}>
        {message}
      </AppText>
    </View>
  );
}

export interface EmptyStateProps {
  readonly title: string;
  readonly message?: string;
  readonly icon?: IconName;
  readonly actionLabel?: string;
  readonly onActionPress?: () => void;
  readonly testID?: string;
  readonly style?: ViewStyle;
}

/** Shown when a query succeeds but returns no records. */
export function EmptyState({
  title,
  message,
  icon = 'file-tray-outline',
  actionLabel,
  onActionPress,
  testID,
  style,
}: EmptyStateProps) {
  return (
    <View testID={testID} style={[styles.centred, style]}>
      <Icon name={icon} size={layout.iconSizeLarge} color={textColors.secondary} />
      <AppText variant="subheading" align="center">
        {title}
      </AppText>
      {message ? (
        <AppText variant="bodySmall" color={textColors.secondary} align="center">
          {message}
        </AppText>
      ) : null}
      {actionLabel && onActionPress ? (
        <View style={styles.action}>
          <Button label={actionLabel} onPress={onActionPress} variant="outline" size="sm" />
        </View>
      ) : null}
    </View>
  );
}

export interface ErrorStateProps {
  readonly title?: string;
  readonly message?: string;
  readonly onRetry?: () => void;
  readonly retryLabel?: string;
  readonly testID?: string;
  readonly style?: ViewStyle;
}

/**
 * Shown when a request fails. Announced as an alert. Offers retry when a handler is
 * supplied. Network, timeout, 5xx and 429 cases map to this component.
 */
export function ErrorState({
  title = 'Something went wrong',
  message = 'The information could not be loaded. Check your connection and try again.',
  onRetry,
  retryLabel = 'Try again',
  testID,
  style,
}: ErrorStateProps) {
  return (
    <View testID={testID} style={[styles.centred, style]}>
      <Icon name="alert-circle-outline" size={layout.iconSizeLarge} color={textColors.secondary} />
      <AppText
        variant="subheading"
        align="center"
        accessibilityRole="alert"
        accessibilityLiveRegion="assertive"
      >
        {title}
      </AppText>
      <AppText variant="bodySmall" color={textColors.secondary} align="center">
        {message}
      </AppText>
      {onRetry ? (
        <View style={styles.action}>
          <Button label={retryLabel} onPress={onRetry} variant="primary" size="md" icon="refresh" />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  centred: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    paddingVertical: spacing.xxxl,
    paddingHorizontal: spacing.lg,
  },
  stack: {
    gap: spacing.md,
    paddingVertical: spacing.lg,
  },
  action: {
    marginTop: spacing.xs,
  },
});
