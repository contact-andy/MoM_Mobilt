import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { IconTile } from '@/components/ui/IconTile';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { surface, text as textColors } from '@/constants/theme/colors';
import { spacing } from '@/constants/theme/spacing';

export interface AccessDeniedScreenProps {
  readonly onBack: () => void;
  /** Optional backend-supplied scope shown to explain the restriction. */
  readonly regionScope?: string | null;
}

/**
 * 403 state: the session stays valid, but the requested action or module is not
 * permitted for this account.
 */
export function AccessDeniedScreen({ onBack, regionScope = null }: AccessDeniedScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader title="Access denied" onBack={onBack} style={styles.header} />
      <View style={styles.body} testID="access-denied">
        <Card padding="lg" style={styles.card}>
          <IconTile icon="lock-closed-outline" tone="danger" />
          <AppText variant="heading" color={textColors.primary} style={styles.title}>
            You do not have access to this section
          </AppText>
          <AppText variant="bodySmall" color={textColors.secondary}>
            Your account is signed in, but this module or action is not permitted. Access is
            controlled by the Ministry backend, and you remain signed in.
          </AppText>
          {regionScope ? (
            <AppText variant="caption" color={textColors.tertiary} style={styles.scope}>
              Your data scope is limited to {regionScope}.
            </AppText>
          ) : null}
          <AppText variant="caption" color={textColors.tertiary} style={styles.help}>
            If you believe this is a mistake, contact your Ministry administrator to review your
            permissions.
          </AppText>
          <Button
            label="Return to dashboard"
            onPress={onBack}
            fullWidth
            style={styles.button}
            testID="access-denied-back"
          />
        </Card>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: surface.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  body: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
  },
  card: {
    gap: spacing.md,
  },
  title: {
    marginTop: spacing.xs,
  },
  scope: {
    marginTop: spacing.xxs,
  },
  help: {
    marginTop: spacing.xxs,
  },
  button: {
    marginTop: spacing.sm,
  },
});
