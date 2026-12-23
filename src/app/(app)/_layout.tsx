import { Drawer } from 'expo-router/drawer';

import { AppDrawerContent } from '@/components/navigation/AppDrawerContent';
import { brand } from '@/constants/theme/colors';
import { layout } from '@/constants/theme/spacing';

/**
 * Drawer layout for the authenticated application area.
 *
 * The drawer hosts the primary modules, the administration entries and the More screen.
 * Permission-aware visibility is applied inside the drawer content.
 */
export default function AppDrawerLayout() {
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
