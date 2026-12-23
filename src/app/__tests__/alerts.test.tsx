import { fireEvent, renderRouter, screen, within } from 'expo-router/testing-library';

import { DEFAULT_ALERT_COUNTS, MOCK_ALERTS } from '@/features/alerts/mock';

async function renderAlerts(initialUrl = '/alerts') {
  return renderRouter({ appDir: 'src/app', overrides: {} }, { initialUrl });
}

function firstAlertOf(category: string) {
  const alert = MOCK_ALERTS.find((item) => item.category === category);
  if (!alert) throw new Error(`No illustrative alert for ${category}`);
  return alert;
}

describe('alerts and notifications', () => {
  it('navigates from Dashboard recent alerts and header to /alerts', async () => {
    const app = await renderRouter({ appDir: 'src/app', overrides: {} }, { initialUrl: '/' });
    await fireEvent.press(screen.getByTestId('dashboard-alert-alert-2'));
    expect(app.getPathname()).toBe('/alerts');
    expect(screen.getByTestId('alerts-overview')).toBeOnTheScreen();
    expect(screen.getByTestId('alerts-total')).toBeOnTheScreen();
    expect(screen.getByTestId('alerts-unread')).toBeOnTheScreen();
    expect(screen.getByTestId('alerts-critical')).toBeOnTheScreen();
  });

  it('renders a drawer badge from the live unread count', async () => {
    await renderAlerts();
    const badge = screen.getByTestId('drawer-alerts-unread-badge');
    expect(badge).toBeOnTheScreen();
    expect(within(badge).getByText(String(DEFAULT_ALERT_COUNTS.unread))).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('alerts-mark-all-read'));
    expect(screen.queryByTestId('drawer-alerts-unread-badge')).toBeNull();
    expect(within(screen.getByTestId('alerts-unread')).getByText('0')).toBeOnTheScreen();
  });

  it('searches, filters by category/priority/read/date and resets', async () => {
    await renderAlerts();
    const overdueAlert = firstAlertOf('Overdue reports');
    await fireEvent.changeText(
      screen.getByTestId('alert-search'),
      overdueAlert.relatedEntity.label,
    );
    expect(screen.getByTestId(`alert-card-${overdueAlert.id}`)).toBeOnTheScreen();

    await fireEvent.changeText(screen.getByTestId('alert-search'), 'no-such-alert');
    expect(screen.getByTestId('alert-empty')).toBeOnTheScreen();
    await fireEvent.press(screen.getByTestId('alert-reset-filters'));
    expect(screen.getByTestId(`alert-card-${overdueAlert.id}`)).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('alert-filter-category-licence-expiry'));
    expect(screen.getByTestId(`alert-card-${firstAlertOf('Licence expiry').id}`)).toBeOnTheScreen();
    expect(screen.queryByTestId(`alert-card-${overdueAlert.id}`)).toBeNull();

    await fireEvent.press(screen.getByTestId('alert-reset-filters'));
    await fireEvent.press(screen.getByTestId('alert-filter-priority-critical'));
    expect(screen.getByTestId(`alert-card-${overdueAlert.id}`)).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('alert-reset-filters'));
    await fireEvent.press(screen.getByTestId('alert-filter-read-unread'));
    expect(
      screen.getByTestId(`alert-card-${MOCK_ALERTS.find((a) => !a.isRead)?.id}`),
    ).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('alert-reset-filters'));
    await fireEvent.press(screen.getByTestId('alert-filter-date-last-7-days'));
    expect(screen.getByTestId(`alert-card-${overdueAlert.id}`)).toBeOnTheScreen();
    expect(
      screen.queryByTestId(`alert-card-${firstAlertOf('General system announcements').id}`),
    ).toBeNull();
  });

  it('toggles read status locally and updates counts immediately', async () => {
    await renderAlerts();
    const unread = MOCK_ALERTS.find((alert) => !alert.isRead);
    expect(unread).toBeDefined();
    const id = unread?.id ?? '';

    await fireEvent.press(screen.getByTestId(`alert-toggle-read-${id}`));
    expect(
      within(screen.getByTestId('alerts-unread')).getByText(
        String(DEFAULT_ALERT_COUNTS.unread - 1),
      ),
    ).toBeOnTheScreen();
    expect(
      within(screen.getByTestId('drawer-alerts-unread-badge')).getByText(
        String(DEFAULT_ALERT_COUNTS.unread - 1),
      ),
    ).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId(`alert-toggle-read-${id}`));
    expect(
      within(screen.getByTestId('alerts-unread')).getByText(String(DEFAULT_ALERT_COUNTS.unread)),
    ).toBeOnTheScreen();
  });

  it('opens alert details and deep-links to the related licence, report or revenue record', async () => {
    const licenceAlert = firstAlertOf('Licence expiry');
    const app = await renderAlerts();
    await fireEvent.press(screen.getByTestId(`alert-card-${licenceAlert.id}`));
    expect(app.getPathname()).toBe(`/alerts/${licenceAlert.id}`);
    const detail = screen.getByTestId('alert-detail');
    expect(within(detail).getAllByText(licenceAlert.title).length).toBeGreaterThan(0);
    expect(within(detail).getByText(licenceAlert.fullDescription)).toBeOnTheScreen();
    expect(screen.getByTestId('alert-open-related')).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('alert-open-related'));
    expect(app.getPathname()).toBe(licenceAlert.relatedEntity.href);

    await renderRouter(
      { appDir: 'src/app', overrides: {} },
      { initialUrl: `/alerts/${firstAlertOf('Overdue reports').id}` },
    );
    expect(screen.getByTestId('alert-open-related')).toBeOnTheScreen();

    await renderRouter(
      { appDir: 'src/app', overrides: {} },
      { initialUrl: `/alerts/${firstAlertOf('Revenue/payment issues').id}` },
    );
    expect(screen.getByTestId('alert-open-related')).toBeOnTheScreen();
  });

  it('omits the related action for a general system announcement and handles unknown IDs', async () => {
    await renderRouter(
      { appDir: 'src/app', overrides: {} },
      { initialUrl: `/alerts/${firstAlertOf('General system announcements').id}` },
    );
    expect(screen.getByTestId('alert-detail')).toBeOnTheScreen();
    expect(screen.queryByTestId('alert-open-related')).toBeNull();

    await renderRouter({ appDir: 'src/app', overrides: {} }, { initialUrl: '/alerts/unknown-id' });
    expect(screen.getByText('Alert not found')).toBeOnTheScreen();
  });

  it('labels data as illustrative and excludes notification delivery workflows', async () => {
    await renderAlerts();
    expect(screen.getByText(/Illustrative alerts only/)).toBeOnTheScreen();
    for (const label of [
      'Send notification',
      'Push notification',
      'Schedule alert',
      'Configure SMS',
    ]) {
      expect(screen.queryByText(label)).toBeNull();
    }
  });
});
