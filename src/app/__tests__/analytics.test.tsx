import { fireEvent, renderRouter, screen } from 'expo-router/testing-library';

async function renderAnalytics(initialUrl = '/analytics') {
  return renderRouter({ appDir: 'src/app', overrides: {} }, { initialUrl });
}

describe('analytics module', () => {
  it('renders the analytics dashboard with an illustrative data-source badge', async () => {
    await renderAnalytics();
    expect(screen.getByTestId('analytics-scroll')).toBeOnTheScreen();
    expect(screen.getByTestId('analytics-data-source')).toBeOnTheScreen();
    expect(screen.getByText('Illustrative data')).toBeOnTheScreen();

    expect(screen.getByTestId('analytics-overview')).toBeOnTheScreen();
    expect(screen.getByTestId('analytics-metric-licences')).toBeOnTheScreen();
    expect(screen.getByTestId('analytics-metric-revenue')).toBeOnTheScreen();
    expect(screen.getByTestId('analytics-licence-distribution')).toBeOnTheScreen();
    expect(screen.getByTestId('analytics-revenue-trend')).toBeOnTheScreen();
    expect(screen.getByTestId('analytics-revenue-breakdown')).toBeOnTheScreen();
    expect(screen.getByTestId('analytics-compliance-trend')).toBeOnTheScreen();
    expect(screen.getByTestId('analytics-regional')).toBeOnTheScreen();
  });

  it('updates the period comparison when the reporting period changes', async () => {
    await renderAnalytics();
    expect(screen.getByText(/Compared with Q2 2026/)).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('analytics-period-q1-2026'));
    expect(screen.getByText('Compared with Q4 2025')).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('analytics-period-q4-2025'));
    expect(screen.getByText(/No earlier illustrative period/)).toBeOnTheScreen();
  });

  it('restricts regional comparison to the selected scope', async () => {
    await renderAnalytics();
    expect(screen.getByTestId('analytics-region-Oromia')).toBeOnTheScreen();
    expect(screen.getByTestId('analytics-region-Tigray')).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('analytics-scope-tigray'));
    expect(screen.getByTestId('analytics-region-Tigray')).toBeOnTheScreen();
    expect(screen.queryByTestId('analytics-region-Oromia')).toBeNull();
  });

  it('switches the revenue breakdown dimension', async () => {
    await renderAnalytics();
    expect(screen.getByRole('tab', { name: 'Category' })).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('tab', { name: 'Region' }));
    expect(screen.getByRole('tab', { name: 'Region' })).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('tab', { name: 'Mineral' }));
    expect(screen.getByRole('tab', { name: 'Mineral' })).toBeOnTheScreen();
  });

  it('is reachable from the drawer and stays read-only', async () => {
    const app = await renderRouter({ appDir: 'src/app', overrides: {} }, { initialUrl: '/' });
    await fireEvent.press(screen.getByRole('button', { name: 'Analytics' }));
    expect(app.getPathname()).toBe('/analytics');
    expect(screen.getByTestId('analytics-scroll')).toBeOnTheScreen();

    for (const label of ['Submit', 'Upload', 'Approve', 'Reject', 'Edit']) {
      expect(screen.queryByText(label)).toBeNull();
    }
  });
});
