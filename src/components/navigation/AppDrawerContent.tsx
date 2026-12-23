import { usePathname } from 'expo-router';
import type { DrawerContentComponentProps } from 'expo-router/drawer';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Avatar } from '@/components/ui/Avatar';
import { Divider } from '@/components/ui/Divider';
import { Icon } from '@/components/ui/Icon';
import {
  DRAWER_ADMIN_DESTINATIONS,
  DRAWER_MAIN_DESTINATIONS,
  type DrawerDestination,
} from '@/constants/navigation';
import { brand, semantic, text as textColors } from '@/constants/theme/colors';
import { componentRadii } from '@/constants/theme/radii';
import { layout, spacing } from '@/constants/theme/spacing';
import { useAlertsState } from '@/features/alerts/state';
import { useAuth } from '@/features/auth/auth-state';

import { navigateTo, toRoutePath } from './navigation';

/**
 * Sidebar content, following the approved mockup: a dark navy panel, the signed-in
 * officer's identity, grouped navigation entries, and a session entry at the foot.
 *
 * Entries the current role cannot access are hidden rather than disabled.
 */
export function AppDrawerContent({ navigation }: DrawerContentComponentProps) {
  const pathname = usePathname();
  const { permissions, user, signOut } = useAuth();
  const { unreadCount } = useAlertsState();
  const displayName = user?.displayName ?? 'Higher Officer';
  const roleTitle = user?.roleTitle ?? '';
  const organisation = user?.organisation ?? 'Ministry of Mines';
  const initials = user?.initials ?? 'MO';

  const mainItems = DRAWER_MAIN_DESTINATIONS.filter((item) =>
    permissions.includes(item.permission),
  );
  const adminItems = DRAWER_ADMIN_DESTINATIONS.filter((item) =>
    permissions.includes(item.permission),
  );

  const renderItem = (item: DrawerDestination) => {
    const isActive = pathname === toRoutePath(item.href);
    return (
      <DrawerItem
        key={item.href}
        item={item}
        isActive={isActive}
        badgeCount={item.href === '/alerts' ? unreadCount : 0}
        onPress={() => {
          navigateTo(item.href);
          navigation.closeDrawer();
        }}
      />
    );
  };

  return (
    <View style={styles.panel}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Close navigation menu"
        onPress={() => navigation.closeDrawer()}
        hitSlop={spacing.sm}
        style={styles.close}
        testID="drawer-close-button"
      >
        <Icon name="close" size={22} color={textColors.onDark} />
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${displayName}, ${roleTitle}. Open profile`}
        onPress={() => {
          navigateTo('/profile');
          navigation.closeDrawer();
        }}
        style={styles.identity}
        testID="drawer-identity"
      >
        <Avatar
          initials={initials}
          label={`${displayName}, ${roleTitle}`}
          size={layout.iconTile + 8}
        />
        <View style={styles.identityText}>
          <AppText variant="subheading" color={textColors.onDark} numberOfLines={1}>
            {displayName}
          </AppText>
          <AppText variant="bodySmall" color={textColors.onDarkMuted} numberOfLines={1}>
            {roleTitle}
          </AppText>
          <AppText variant="caption" color={textColors.onDarkMuted} numberOfLines={1}>
            {organisation}
          </AppText>
        </View>
        <Icon name="chevron-forward" size={18} color={textColors.onDarkMuted} />
      </Pressable>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <DrawerSectionLabel label="Main menu" />
        {mainItems.map(renderItem)}

        {adminItems.length > 0 ? (
          <>
            <Divider color={brand.navySoft} style={styles.divider} />
            <DrawerSectionLabel label="Administration" />
            {adminItems.map(renderItem)}
          </>
        ) : null}
      </ScrollView>

      <Divider color={brand.navySoft} style={styles.divider} />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Log out"
        accessibilityHint="Sign out of the executive monitor"
        onPress={() => {
          void signOut();
          navigation.closeDrawer();
        }}
        style={({ pressed }) => [styles.logOut, { opacity: pressed ? 0.6 : 1 }]}
        testID="drawer-log-out"
      >
        <Icon name="log-out-outline" size={layout.iconSize} color={semantic.danger} />
        <AppText variant="label" color={semantic.danger}>
          Log out
        </AppText>
      </Pressable>
    </View>
  );
}

interface DrawerItemProps {
  readonly item: DrawerDestination;
  readonly isActive: boolean;
  readonly badgeCount?: number;
  readonly onPress: () => void;
}

function DrawerItem({ item, isActive, badgeCount = 0, onPress }: DrawerItemProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: isActive }}
      accessibilityLabel={item.label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.item,
        isActive ? styles.itemActive : null,
        { opacity: pressed ? 0.7 : 1 },
      ]}
      testID={`drawer-item-${item.label.toLowerCase().replace(/[^a-z]+/g, '-')}`}
    >
      <Icon
        name={item.icon}
        size={layout.iconSize}
        color={isActive ? textColors.onDark : textColors.onDarkMuted}
      />
      <AppText
        variant="label"
        color={isActive ? textColors.onDark : textColors.onDarkMuted}
        style={styles.itemLabel}
      >
        {item.label}
      </AppText>
      {badgeCount > 0 ? (
        <View style={styles.badge} testID="drawer-alerts-unread-badge">
          <AppText variant="overline" color={brand.navySurface}>
            {badgeCount > 99 ? '99+' : String(badgeCount)}
          </AppText>
        </View>
      ) : null}
      {item.hasSubmenu ? (
        <Icon name="chevron-down" size={16} color={textColors.onDarkMuted} />
      ) : null}
    </Pressable>
  );
}

function DrawerSectionLabel({ label }: { label: string }) {
  return (
    <AppText variant="overline" color={textColors.onDarkMuted} style={styles.sectionLabel}>
      {label}
    </AppText>
  );
}

const styles = StyleSheet.create({
  panel: {
    flex: 1,
    backgroundColor: brand.navySurface,
    paddingTop: spacing.xxl,
  },
  close: {
    alignSelf: 'flex-start',
    marginLeft: spacing.lg,
    marginBottom: spacing.lg,
    width: layout.touchTarget,
    height: layout.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  identity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  identityText: {
    flex: 1,
    gap: spacing.xxs,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.lg,
  },
  sectionLabel: {
    paddingHorizontal: spacing.sm,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: layout.touchTarget,
    paddingHorizontal: spacing.md,
    borderRadius: componentRadii.button,
    marginBottom: spacing.xxs,
  },
  itemActive: {
    backgroundColor: brand.goldMuted,
  },
  itemLabel: {
    flex: 1,
  },
  badge: {
    minWidth: 24,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: componentRadii.badge,
    backgroundColor: brand.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    marginHorizontal: spacing.lg,
    marginVertical: spacing.xs,
  },
  logOut: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: layout.touchTarget,
    paddingHorizontal: spacing.lg,
  },
});
