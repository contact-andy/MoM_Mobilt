import { Tabs } from 'expo-router/tabs';

import { Icon } from '@/components/ui/Icon';
import { TAB_DESTINATIONS } from '@/constants/navigation';
import { border, brand, text as textColors } from '@/constants/theme/colors';
import { layout, spacing } from '@/constants/theme/spacing';
import { textStyles } from '@/constants/theme/typography';

/**
 * Bottom tab bar: Dashboard, Licences, Revenue, Reports and More.
 *
 * The active label and icon use `brand.goldInk`, because brand gold `#C59620` reaches only
 * 2.71 : 1 on white and cannot carry text (decision D1).
 */
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: brand.goldInk,
        tabBarInactiveTintColor: textColors.secondary,
        tabBarStyle: {
          backgroundColor: textColors.onDark,
          borderTopWidth: 1,
          borderTopColor: border.default,
          height: layout.tabBarHeight,
          paddingTop: spacing.xs,
        },
        tabBarLabelStyle: textStyles.tabLabel,
        tabBarItemStyle: { paddingVertical: spacing.xxs },
      }}
    >
      {TAB_DESTINATIONS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.label,
            tabBarIcon: ({ color, focused }) => (
              <Icon name={focused ? tab.activeIcon : tab.icon} size={22} color={String(color)} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
