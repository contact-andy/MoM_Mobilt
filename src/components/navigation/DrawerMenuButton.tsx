import { useNavigation } from 'expo-router';
import type { DrawerNavigationProp } from 'expo-router/drawer';

import { IconButton } from '@/components/ui/IconButton';

/** Parameter list shape used when talking to the drawer navigator. */
type DrawerNavigation = DrawerNavigationProp<Record<string, undefined>>;

/**
 * Opens the sidebar. The drawer navigator owns the toggle action, so the button only
 * dispatches it.
 */
export function DrawerMenuButton({ label = 'Open navigation menu' }: { label?: string }) {
  const navigation = useNavigation<DrawerNavigation>();
  return (
    <IconButton
      icon="menu"
      label={label}
      onPress={() => navigation.toggleDrawer()}
      testID="drawer-menu-button"
    />
  );
}
