import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { IconButton } from '@/components/ui/IconButton';
import { IconTile } from '@/components/ui/IconTile';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { surface, text as textColors } from '@/constants/theme/colors';
import { layout, spacing } from '@/constants/theme/spacing';
import type { IconName } from '@/types/ui';

import { DrawerMenuButton } from './DrawerMenuButton';
import { navigateTo } from './navigation';

export interface ModulePlaceholderProps {
  /** Screen title, shown in the header. */
  readonly title: string;
  /** Short description of what the module does. */
  readonly description: string;
  readonly icon: IconName;
  /** The phase in which the module is implemented. */
  readonly phase: string;
  /**
   * `menu` shows the sidebar button, for top-level destinations.
   * `back` shows a back button, for destinations opened from the More screen.
   */
  readonly variant?: 'menu' | 'back';
}

/**
 * Placeholder screen for a navigation destination.
 *
 * It establishes the shared screen chrome — safe area, header and content spacing — so
 * later phases only replace the body. No business data is shown.
 */
export function ModulePlaceholder({
  title,
  description,
  icon,
  phase,
  variant = 'menu',
}: ModulePlaceholderProps) {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title={title}
        onBack={variant === 'back' ? () => router.back() : undefined}
        leftSlot={variant === 'menu' ? <DrawerMenuButton /> : undefined}
        rightSlot={
          <IconButton
            icon="notifications-outline"
            label="Notifications"
            onPress={() => navigateTo('/alerts')}
            testID="header-notifications-button"
          />
        }
        style={styles.header}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Card>
          <View style={styles.intro}>
            <IconTile icon={icon} tone="gold" size={layout.iconTile + 8} />
            <View style={styles.introText}>
              <AppText variant="heading" color={textColors.primary}>
                {title}
              </AppText>
              <StatusBadge label={`Planned for ${phase}`} tone="info" size="sm" />
            </View>
          </View>
          <AppText variant="body" color={textColors.secondary} style={styles.description}>
            {description}
          </AppText>
        </Card>
      </ScrollView>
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
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    gap: layout.cardGap,
  },
  intro: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  introText: {
    flex: 1,
    gap: spacing.xs,
  },
  description: {
    marginBottom: spacing.xs,
  },
});
