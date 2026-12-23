import { Redirect, usePathname } from 'expo-router';
import { Drawer } from 'expo-router/drawer';

import { AppDrawerContent } from '@/components/navigation/AppDrawerContent';
import { brand } from '@/constants/theme/colors';
import { layout } from '@/constants/theme/spacing';
import {
  AuthLoadingScreen,
  hasPermission,
  requiredPermissionForPath,
  useAuth,
} from '@/features/auth';

const ACCESS_DENIED_PATH = '/access-denied';

/**
 * Protected layout for the application area.
 *
 * - Unauthenticated users are redirected to sign-in.
 * - Signed-in users are redirected away from routes their permissions do not cover,
 *   and from the access-denied state until a 403 (or manual navigation) sets it.
 *
 * Navigation hiding is only a UX measure; the backend remains authoritative.
 */
export default function AppDrawerLayout() {
  const { status, permissions, accessDenied } = useAuth();
  const pathname = usePathname();

  if (status === 'restoring') return <AuthLoadingScreen />;
  if (status !== 'authenticated') return <Redirect href="/login" />;

  const required = requiredPermissionForPath(pathname);
  if (required && !hasPermission(permissions, required)) {
    return <Redirect href={ACCESS_DENIED_PATH} />;
  }
  if (accessDenied && pathname !== ACCESS_DENIED_PATH) {
    return <Redirect href={ACCESS_DENIED_PATH} />;
  }

  return (
    <Drawer
      drawerContent={(props) => <AppDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerType: 'front',
        drawerStyle: {
          backgroundColor: brand.navySurface,
          width: Math.min(320, layout.touchTarget * 8),
        },
      }}
    >
      <Drawer.Screen name="(tabs)" />
      <Drawer.Screen name="alerts" />
      <Drawer.Screen name="map" />
      <Drawer.Screen name="analytics" />
      <Drawer.Screen name="users" />
      <Drawer.Screen name="settings" />
      <Drawer.Screen name="audit-logs" />
      <Drawer.Screen name="profile" />
      <Drawer.Screen name="licence/[id]" options={{ drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen
        name="revenue-transaction/[reference]"
        options={{ drawerItemStyle: { display: 'none' } }}
      />
      <Drawer.Screen name="report/[reference]" options={{ drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen name="alerts/[id]" options={{ drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen name="access-denied" options={{ drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen name="documents" />
      <Drawer.Screen name="data-export" />
      <Drawer.Screen name="bookmarks" />
      <Drawer.Screen name="calendar" />
      <Drawer.Screen name="help" />
      <Drawer.Screen name="feedback" />
      <Drawer.Screen name="about" />
    </Drawer>
  );
}
