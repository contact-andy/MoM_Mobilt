import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Divider } from '@/components/ui/Divider';
import { IconButton } from '@/components/ui/IconButton';
import { ListRow } from '@/components/ui/ListRow';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import {
  MORE_SUPPORT_DESTINATIONS,
  MORE_TOOL_DESTINATIONS,
  type MoreDestination,
} from '@/constants/navigation';
import { surface, text as textColors } from '@/constants/theme/colors';
import { layout, spacing } from '@/constants/theme/spacing';
import { useAuth } from '@/features/auth/auth-state';

import { DrawerMenuButton } from './DrawerMenuButton';
import { navigateTo } from './navigation';

/**
 * More screen: the infrequently used but essential tools, grouped as in the approved
 * mockup. Destinations the current role cannot access are hidden.
 */
export function MoreScreen() {
  const { permissions } = useAuth();
  const tools = MORE_TOOL_DESTINATIONS.filter((item) => permissions.includes(item.permission));
  const support = MORE_SUPPORT_DESTINATIONS.filter((item) => permissions.includes(item.permission));

  const renderRow = (item: MoreDestination) => (
    <ListRow
      key={item.href}
      title={item.label}
      description={item.description}
      icon={item.icon}
      iconTone={item.tone}
      onPress={() => navigateTo(item.href)}
      accessibilityHint={`Opens ${item.label}`}
      testID={`more-item-${item.label.toLowerCase().replace(/[^a-z]+/g, '-')}`}
    />
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title="More"
        leftSlot={<DrawerMenuButton />}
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
        <AppText variant="overline" color={textColors.secondary}>
          Tools &amp; resources
        </AppText>
        <Card padding="none" style={styles.card}>
          {tools.map((item, index) => (
            <View key={item.href}>
              {index > 0 ? <Divider inset={spacing.lg + layout.iconTile + spacing.md} /> : null}
              {renderRow(item)}
            </View>
          ))}
        </Card>

        <AppText variant="overline" color={textColors.secondary} style={styles.sectionLabel}>
          Support
        </AppText>
        <Card padding="none" style={styles.card}>
          {support.map((item, index) => (
            <View key={item.href}>
              {index > 0 ? <Divider inset={spacing.lg + layout.iconTile + spacing.md} /> : null}
              {renderRow(item)}
            </View>
          ))}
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
    gap: spacing.sm,
    paddingBottom: spacing.giant,
  },
  sectionLabel: {
    marginTop: spacing.lg,
  },
  card: {
    marginBottom: spacing.sm,
  },
});
