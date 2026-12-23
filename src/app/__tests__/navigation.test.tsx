import { fireEvent, renderRouter, screen } from 'expo-router/testing-library';

import { toRoutePath } from '@/components/navigation/navigation';
import {
  DRAWER_ADMIN_DESTINATIONS,
  DRAWER_MAIN_DESTINATIONS,
  MORE_SUPPORT_DESTINATIONS,
  MORE_TOOL_DESTINATIONS,
  TAB_DESTINATIONS,
} from '@/constants/navigation';

const TAB_LABELS = ['Dashboard', 'Licences', 'Revenue', 'Reports', 'More'];

async function renderApp(initialUrl = '/') {
  return renderRouter({ appDir: 'src/app', overrides: {} }, { initialUrl });
}

describe('bottom tab navigation', () => {
  it('exposes exactly the five primary tabs, in order', async () => {
    await renderApp();
    const tabs = screen.getAllByRole('button', { name: /, tab, \d of 5$/ });
    expect(tabs).toHaveLength(5);
    expect(tabs.map((tab) => String(tab.props.accessibilityLabel).split(',')[0])).toEqual(
      TAB_LABELS,
    );
  });

  it('lands on the dashboard', async () => {
    const app = await renderApp();
    expect(app.getPathname()).toBe('/');
    expect(screen.getByRole('header', { name: 'Dashboard' })).toBeOnTheScreen();
  });

  it.each([
    ['Licences', '/licences'],
    ['Revenue', '/revenue'],
    ['Reports', '/reports'],
    ['More', '/more'],
  ])('navigates to the %s tab', async (label, path) => {
    const app = await renderApp();
    await fireEvent.press(screen.getByRole('button', { name: new RegExp(`^${label}, tab,`) }));
    expect(app.getPathname()).toBe(path);
  });

  it('returns to the dashboard when the Dashboard tab is pressed', async () => {
    const app = await renderApp('/licences');
    await fireEvent.press(screen.getByRole('button', { name: /^Dashboard, tab,/ }));
    expect(app.getPathname()).toBe('/');
  });
});

describe('drawer navigation', () => {
  it('lists every documented destination', async () => {
    await renderApp();
    for (const item of [...DRAWER_MAIN_DESTINATIONS, ...DRAWER_ADMIN_DESTINATIONS]) {
      expect(screen.getByRole('button', { name: item.label })).toBeOnTheScreen();
    }
    expect(screen.getByRole('button', { name: 'Log out' })).toBeOnTheScreen();
  });

  it.each([
    ['Alerts & Notifications', '/alerts'],
    ['Map', '/map'],
    ['Analytics', '/analytics'],
    ['Users', '/users'],
    ['Settings', '/settings'],
    ['Audit Logs', '/audit-logs'],
  ])('navigates to %s', async (label, path) => {
    const app = await renderApp();
    await fireEvent.press(screen.getByRole('button', { name: label }));
    expect(app.getPathname()).toBe(path);
  });

  it('navigates to a tab module from the drawer', async () => {
    const app = await renderApp();
    await fireEvent.press(screen.getByRole('button', { name: 'Licences' }));
    expect(app.getPathname()).toBe('/licences');
  });

  it('marks the current destination as selected', async () => {
    await renderApp('/analytics');
    expect(
      screen.getByRole('button', { name: 'Analytics' }).props.accessibilityState,
    ).toMatchObject({ selected: true });
    expect(screen.getByRole('button', { name: 'Map' }).props.accessibilityState).toMatchObject({
      selected: false,
    });
  });

  it('opens the profile from the officer identity block', async () => {
    const app = await renderApp();
    await fireEvent.press(screen.getByRole('button', { name: /Open profile$/ }));
    expect(app.getPathname()).toBe('/profile');
  });

  it('exposes a menu button that opens the drawer', async () => {
    await renderApp();
    expect(screen.getByRole('button', { name: 'Open navigation menu' })).toBeOnTheScreen();
  });
});

describe('more section', () => {
  it('lists the tools and support destinations', async () => {
    await renderApp('/more');
    for (const item of [...MORE_TOOL_DESTINATIONS, ...MORE_SUPPORT_DESTINATIONS]) {
      expect(screen.getByText(item.label)).toBeOnTheScreen();
    }
  });

  it.each([
    ['Document Library', '/documents'],
    ['Data Export', '/data-export'],
    ['Bookmarks', '/bookmarks'],
    ['Calendar', '/calendar'],
    ['Help & Support', '/help'],
    ['Feedback', '/feedback'],
    ['About App', '/about'],
  ])('opens %s', async (label, path) => {
    const app = await renderApp('/more');
    await fireEvent.press(screen.getByText(label));
    expect(app.getPathname()).toBe(path);
  });

  it('returns to More when the back button is pressed', async () => {
    const app = await renderApp('/more');
    await fireEvent.press(screen.getByText('Document Library'));
    expect(app.getPathname()).toBe('/documents');
    await fireEvent.press(screen.getByRole('button', { name: 'Back' }));
    expect(app.getPathname()).toBe('/more');
  });
});

describe('navigation structure', () => {
  it('never routes two different destinations to the same path', () => {
    const hrefs = [
      ...TAB_DESTINATIONS.map((item) => item.href),
      ...DRAWER_MAIN_DESTINATIONS.map((item) => item.href),
      ...DRAWER_ADMIN_DESTINATIONS.map((item) => item.href),
      ...MORE_TOOL_DESTINATIONS.map((item) => item.href),
      ...MORE_SUPPORT_DESTINATIONS.map((item) => item.href),
    ];
    const paths = hrefs.map(toRoutePath);
    expect(new Set(paths).size).toBe(new Set(hrefs).size);
  });

  it('keeps the More destinations clear of the primary modules', () => {
    const modulePaths = new Set(
      [...TAB_DESTINATIONS, ...DRAWER_MAIN_DESTINATIONS, ...DRAWER_ADMIN_DESTINATIONS].map((item) =>
        toRoutePath(item.href),
      ),
    );
    const morePaths = [...MORE_TOOL_DESTINATIONS, ...MORE_SUPPORT_DESTINATIONS].map((item) =>
      toRoutePath(item.href),
    );
    expect(morePaths.filter((path) => modulePaths.has(path))).toEqual([]);
    expect(new Set(morePaths).size).toBe(morePaths.length);
  });

  it('keeps the tab names unique', () => {
    const names = TAB_DESTINATIONS.map((item) => item.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it('declares the five documented tabs in the documented order', () => {
    expect(TAB_DESTINATIONS.map((item) => item.label)).toEqual(TAB_LABELS);
  });
});
