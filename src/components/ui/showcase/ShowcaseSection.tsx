import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { text as textColors } from '@/constants/theme/colors';
import { spacing } from '@/constants/theme/spacing';

import { AppText } from '../AppText';

export interface ShowcaseSectionProps {
  readonly title: string;
  readonly description?: string;
  readonly children: ReactNode;
}

/** Titled group in the design-system showcase. Development use only. */
export function ShowcaseSection({ title, description, children }: ShowcaseSectionProps) {
  return (
    <View style={styles.section} accessibilityRole="none">
      <AppText variant="heading" accessibilityRole="header">
        {title}
      </AppText>
      {description ? (
        <AppText variant="bodySmall" color={textColors.secondary}>
          {description}
        </AppText>
      ) : null}
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: spacing.xs,
    paddingBottom: spacing.xxl,
  },
  content: {
    gap: spacing.md,
    paddingTop: spacing.md,
  },
});
