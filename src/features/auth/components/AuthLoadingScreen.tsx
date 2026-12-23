import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LoadingState } from '@/components/ui/state/StateViews';
import { surface } from '@/constants/theme/colors';
import { spacing } from '@/constants/theme/spacing';

/** Shown while a stored session is being restored. */
export function AuthLoadingScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
      <View style={styles.body} testID="auth-loading">
        <LoadingState message="Restoring your session…" skeletonLines={3} />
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
