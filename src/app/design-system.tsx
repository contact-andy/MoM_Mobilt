import { Redirect } from 'expo-router';

/**
 * Development-only route. It is not linked from production navigation.
 *
 * The gallery is `require`d only inside the `__DEV__` branch so production bundles do not
 * include it. Production builds redirect to the root route.
 */
export default function DesignSystemRoute() {
  if (__DEV__) {
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- lazy dev-only load keeps the gallery out of production bundles
    const { DesignSystemShowcase } = require('@/components/ui/showcase');
    return <DesignSystemShowcase />;
  }
  return <Redirect href="/" />;
}
