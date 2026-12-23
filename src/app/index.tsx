import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { text as textColors } from '@/constants/theme/colors';
import { spacing } from '@/constants/theme/spacing';

/**
 * Temporary scaffold placeholder.
 *
 * Replaced by the authentication shell in Phase 2. It contains no branding, no product
 * navigation and no business data. The development-only design-system link appears only in
 * development builds.
 */
export default function ScaffoldScreen() {
  return (
    <View style={styles.screen}>
      <AppText variant="title">Scaffold</AppText>
      <AppText variant="bodySmall" color={textColors.secondary}>
        Phase 0 complete
      </AppText>
      {__DEV__ ? (
        <Link href="/design-system" style={styles.link}>
          <AppText variant="label">Design system (development only)</AppText>
        </Link>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  link: {
    marginTop: spacing.lg,
  },
});
