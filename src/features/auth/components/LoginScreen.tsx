import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/AppText';
import { Banner } from '@/components/ui/Banner';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { GradientSurface } from '@/components/ui/GradientSurface';
import { TextField } from '@/components/ui/TextField';
import { surface, text as textColors } from '@/constants/theme/colors';
import { layout, spacing } from '@/constants/theme/spacing';

import { AuthError } from '../errors';
import type { AuthCredentials } from '../types';

export interface LoginScreenProps {
  readonly onSignIn: (credentials: AuthCredentials) => Promise<void>;
  /** Session message such as an expired session or a completed sign-out. */
  readonly notice?: string | null;
  /** True when the development mock adapter is active. */
  readonly mockMode?: boolean;
}

interface FieldErrors {
  readonly identifier?: string;
  readonly password?: string;
}

function validate(identifier: string, password: string, touched: boolean): FieldErrors {
  if (!touched) return {};
  return {
    ...(identifier.trim().length === 0 ? { identifier: 'Enter your username or email.' } : {}),
    ...(password.length === 0 ? { password: 'Enter your password.' } : {}),
  };
}

/**
 * Executive sign-in screen.
 *
 * There is deliberately no registration, sign-up or password-reset entry: accounts are
 * provisioned by the Ministry. Error text is safe and never echoes credentials.
 */
export function LoginScreen({ onSignIn, notice = null, mockMode = false }: LoginScreenProps) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const errors = validate(identifier, password, submitted);
  const hasErrors = Boolean(errors.identifier || errors.password);

  const submit = async () => {
    setSubmitted(true);
    setFormError(null);
    if (identifier.trim().length === 0 || password.length === 0) return;

    setBusy(true);
    try {
      await onSignIn({ identifier: identifier.trim(), password });
      setPassword('');
    } catch (error) {
      // Only the safe, mapped message is shown; raw errors are never rendered.
      setFormError(
        error instanceof AuthError
          ? error.toUserMessage()
          : 'Sign-in failed. Check your connection and try again.',
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          testID="login-scroll"
        >
          <GradientSurface variant="gold" padding={spacing.xl} testID="login-branding">
            <AppText variant="overline" color={textColors.onDark}>
              Ministry of Mines · Ethiopia
            </AppText>
            <AppText variant="display" color={textColors.onDark}>
              Mining Cadastre
            </AppText>
            <AppText variant="title" color={textColors.onDark}>
              Executive Monitor
            </AppText>
            <AppText variant="bodySmall" color={textColors.onDarkMuted} style={styles.heroNote}>
              Authorized Ministry personnel only.
            </AppText>
          </GradientSurface>

          <Card padding="lg" style={styles.card} testID="login-form">
            <AppText variant="heading" color={textColors.primary}>
              Sign in
            </AppText>
            <AppText variant="bodySmall" color={textColors.secondary} style={styles.subtitle}>
              Use the credentials issued by your Ministry administrator.
            </AppText>

            {mockMode ? (
              <Banner
                tone="warning"
                title="Development sign-in"
                message="Mock authentication is active. This is not production sign-in."
                testID="login-mock-banner"
                style={styles.banner}
              />
            ) : null}

            {notice ? (
              <Banner
                tone="info"
                title="Session"
                message={notice}
                testID="login-notice"
                style={styles.banner}
              />
            ) : null}

            {formError ? (
              <Banner
                tone="danger"
                title="Could not sign in"
                message={formError}
                testID="login-error"
                style={styles.banner}
              />
            ) : null}

            <View style={styles.form}>
              <TextField
                label="Username or email"
                value={identifier}
                onChangeText={setIdentifier}
                placeholder="e.g. officer@mines.gov.et"
                leftIcon="person-outline"
                keyboardType="email-address"
                autoComplete="username"
                returnKeyType="next"
                error={errors.identifier}
                disabled={busy}
                testID="login-identifier"
              />
              <TextField
                label="Password"
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                leftIcon="lock-closed-outline"
                secure
                autoComplete="current-password"
                returnKeyType="go"
                onSubmitEditing={submit}
                error={errors.password}
                disabled={busy}
                testID="login-password"
              />

              <Button
                label="Sign in"
                onPress={submit}
                loading={busy}
                disabled={busy || (submitted && hasErrors)}
                fullWidth
                accessibilityHint="Signs in to the executive monitor"
                testID="login-submit"
              />
            </View>

            <AppText variant="caption" color={textColors.tertiary} style={styles.footnote}>
              Accounts are provisioned by the Ministry. There is no self-registration.
            </AppText>
          </Card>

          <AppText variant="caption" color={textColors.tertiary} style={styles.footer}>
            Mining Cadastre Executive Monitor · Authorized access only
          </AppText>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: surface.background,
  },
  flex: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.lg,
    paddingBottom: spacing.xl,
    maxWidth: 560,
    width: '100%',
    alignSelf: 'center',
  },
  card: {
    marginTop: -spacing.xl,
  },
  heroNote: {
    marginTop: spacing.xs,
  },
  subtitle: {
    marginTop: spacing.xxs,
  },
  banner: {
    marginTop: spacing.md,
  },
  form: {
    marginTop: spacing.lg,
    gap: spacing.lg,
  },
  footnote: {
    marginTop: spacing.lg,
  },
  footer: {
    textAlign: 'center',
    marginTop: spacing.xs,
    minHeight: layout.touchTarget,
  },
});
