import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LoadingState } from '@/components/ui/state/StateViews';
import { surface } from '@/constants/theme/colors';
import { spacing } from '@/constants/theme/spacing';

export interface AuthLoadingScreenProps {
  readonly message?: string;
}

/** Shown while a stored session is restored or a route transition completes. */
export function AuthLoadingScreen({ message = 'Restoring your session…' }: AuthLoadingScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
      <View style={styles.body} testID="auth-loading">
        <LoadingState message={message} skeletonLines={3} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: surface.background,
  },
  body: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
  },
});
