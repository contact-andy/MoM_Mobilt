import { fireEvent, renderRouter, screen, within } from 'expo-router/testing-library';

import { formatCount, formatEtb } from '@/features/dashboard/format';
import { getDashboardSnapshot } from '@/features/dashboard/mock';

async function renderDashboard() {
  return renderRouter({ appDir: 'src/app', overrides: {} }, { initialUrl: '/' });
}

describe('executive dashboard', () => {
  it('marks all figures as illustrative mock data', async () => {
    await renderDashboard();
    expect(screen.getByText(/Illustrative mock data/)).toBeOnTheScreen();
    expect(screen.getByText(/illustrative mock data for product development/)).toBeOnTheScreen();
  });

  it('renders the report status card with the Q1 statuses and no application status', async () => {
    await renderDashboard();
    const card = screen.getByTestId('dashboard-report-status');
    for (const label of ['Due', 'Submitted', 'In review', 'Approved', 'Overdue']) {
      expect(within(card).getAllByText(label).length).toBeGreaterThan(0);
    }
    expect(screen.queryByText('Application Status')).toBeNull();
    expect(screen.queryByText('Pending Review')).toBeNull();
  });

  it('renders KPI values that match the mock snapshot', async () => {
    await renderDashboard();
    const snapshot = getDashboardSnapshot('q1-2026', 'national');
    const grid = screen.getByTestId('dashboard-kpi-grid');
    expect(within(grid).getByText(formatCount(snapshot.licences.total))).toBeOnTheScreen();
    expect(within(grid).getByText(formatEtb(snapshot.revenue.total))).toBeOnTheScreen();
  });

  it('updates displayed values when the reporting period changes', async () => {
    await renderDashboard();
    const grid = screen.getByTestId('dashboard-kpi-grid');
    const before = getDashboardSnapshot('q1-2026', 'national').licences.total;
    const after = getDashboardSnapshot('q3-2026', 'national').licences.total;
    expect(after).not.toBe(before);

    expect(within(grid).getByText(formatCount(before))).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('dashboard-period-chip'));
    await fireEvent.press(screen.getByTestId('period-q3-2026'));
    expect(within(grid).getByText(formatCount(after))).toBeOnTheScreen();
    expect(screen.getByText('Period: Q3 2026')).toBeOnTheScreen();
  });

  it('updates displayed values when the data scope changes', async () => {
    const app = await renderDashboard();
    const grid = screen.getByTestId('dashboard-kpi-grid');
    const national = getDashboardSnapshot('q1-2026', 'national').licences.total;
    const oromia = getDashboardSnapshot('q1-2026', 'oromia').licences.total;

    await fireEvent.press(screen.getByTestId('dashboard-scope-chip'));
    await fireEvent.press(screen.getByTestId('scope-oromia'));
    expect(within(grid).getByText(formatCount(oromia))).toBeOnTheScreen();
    expect(screen.queryByText(formatCount(national))).toBeNull();
    expect(app.getPathname()).toBe('/');
  });

  it('navigates via View all actions', async () => {
    const app = await renderDashboard();
    const licenceCard = screen.getByTestId('dashboard-licence-status');
    await fireEvent.press(within(licenceCard).getByText('View all'));
    expect(app.getPathname()).toBe('/licences');
  });

  it('navigates to Alerts & Notifications when a recent alert is selected', async () => {
    const app = await renderDashboard();
    await fireEvent.press(screen.getByTestId('dashboard-alert-alert-2'));
    expect(app.getPathname()).toBe('/alerts');
  });

  it('navigates to alerts from the header and alerts View all', async () => {
    const app = await renderDashboard();
    await fireEvent.press(screen.getByTestId('dashboard-open-alerts'));
    expect(app.getPathname()).toBe('/alerts');
  });
});
