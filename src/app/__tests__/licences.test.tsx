import { fireEvent, renderRouter, screen, within } from 'expo-router/testing-library';

import { MOCK_LICENCES } from '@/features/licences/mock';

async function renderLicences(initialUrl = '/licences') {
  return renderRouter({ appDir: 'src/app', overrides: {} }, { initialUrl });
}

describe('licence monitoring', () => {
  it('shows the licence list via the Licences tab and Dashboard View all', async () => {
    const app = await renderRouter({ appDir: 'src/app', overrides: {} }, { initialUrl: '/' });
    const licenceCard = screen.getByTestId('dashboard-licence-status');
    await fireEvent.press(within(licenceCard).getByText('View all'));
    expect(app.getPathname()).toBe('/licences');
    expect(screen.getByText('ML-ET-2021-0142')).toBeOnTheScreen();
  });

  it('filters by search term and shows the empty state', async () => {
    await renderLicences();
    const search = screen.getByTestId('licence-search');
    await fireEvent.changeText(search, 'Rift Valley');
    expect(screen.getByText('EL-ET-2020-0387')).toBeOnTheScreen();
    expect(screen.queryByText('ML-ET-2021-0142')).toBeNull();

    await fireEvent.changeText(search, 'nonexistent-holder');
    expect(screen.getByTestId('licence-empty')).toBeOnTheScreen();
    await fireEvent.press(screen.getByText('Reset filters'));
    expect(screen.getByText('ML-ET-2021-0142')).toBeOnTheScreen();
  });

  it('filters by status, type, region and expiry, and resets', async () => {
    await renderLicences();
    await fireEvent.press(screen.getByTestId('filter-status-suspended'));
    expect(screen.getByText('EL-ET-2019-0221')).toBeOnTheScreen();
    expect(screen.queryByText('ML-ET-2021-0142')).toBeNull();

    await fireEvent.press(screen.getByTestId('licence-reset-filters'));
    expect(screen.getByText('ML-ET-2021-0142')).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('expiry-bucket-within30'));
    expect(screen.getByText('SML-ET-2022-0091')).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('licence-reset-filters'));
    await fireEvent.press(screen.getByTestId('filter-region-amhara'));
    expect(screen.getByText('ML-ET-2018-0064')).toBeOnTheScreen();
    expect(screen.queryByText('ML-ET-2021-0142')).toBeNull();
  });

  it('opens a licence detail screen and returns via Back', async () => {
    const app = await renderLicences();
    await fireEvent.press(screen.getByTestId('licence-card-lic-001'));
    expect(app.getPathname()).toBe('/licence/lic-001');
    const detail = screen.getByTestId('licence-detail');
    expect(within(detail).getAllByText('ML-ET-2021-0142').length).toBeGreaterThan(0);
    expect(within(detail).getAllByText('Abyssinia Minerals PLC').length).toBeGreaterThan(0);
    expect(within(detail).getByText('Licence information')).toBeOnTheScreen();
    expect(within(detail).getByText('Compliance information')).toBeOnTheScreen();
    expect(within(detail).getByText('Timeline (illustrative events)')).toBeOnTheScreen();
    expect(within(detail).getByText('Licence granted')).toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Back' }));
    expect(app.getPathname()).toBe('/licences');
  });

  it('does not show application workflow labels', async () => {
    await renderLicences();
    for (const label of ['Submit application', 'Approve', 'Reject', 'Process renewal']) {
      expect(screen.queryByText(label)).toBeNull();
    }
  });

  it('marks the dataset as illustrative', async () => {
    await renderLicences();
    expect(screen.getByText(/illustrative mock data/)).toBeOnTheScreen();
    expect(MOCK_LICENCES.length).toBeGreaterThan(0);
  });
});
