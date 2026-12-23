import { fireEvent, renderRouter, screen, within } from 'expo-router/testing-library';

import { formatEtb } from '@/features/revenue';
import { getRevenueSnapshot } from '@/features/revenue/mock';

async function renderRevenue(initialUrl = '/revenue') {
  return renderRouter({ appDir: 'src/app', overrides: {} }, { initialUrl });
}

describe('revenue monitoring', () => {
  it('navigates from Dashboard View all Revenue and shows period figures', async () => {
    const app = await renderRouter({ appDir: 'src/app', overrides: {} }, { initialUrl: '/' });
    const revenueCard = screen.getByTestId('dashboard-revenue');
    await fireEvent.press(within(revenueCard).getByText('View all'));
    expect(app.getPathname()).toBe('/revenue');

    const q3 = getRevenueSnapshot('q3-2026');
    expect(screen.getByTestId('revenue-period-collected')).toBeOnTheScreen();
    expect(screen.getByTestId('revenue-outstanding')).toBeOnTheScreen();
    expect(screen.getByText(formatEtb(q3.collected))).toBeOnTheScreen();
    expect(screen.getByText(formatEtb(q3.outstanding))).toBeOnTheScreen();
  });

  it('updates collected, outstanding and records when changing period', async () => {
    await renderRevenue();
    const q3 = getRevenueSnapshot('q3-2026');
    const q4 = getRevenueSnapshot('q4-2025');

    await fireEvent.press(screen.getByTestId('revenue-period-chip'));
    await fireEvent.press(screen.getByTestId('revenue-period-q4-2025'));
    expect(screen.getByText(formatEtb(q4.collected))).toBeOnTheScreen();
    expect(screen.queryByText(formatEtb(q3.collected))).toBeNull();
    expect(screen.getByTestId('revenue-record-REV-2025-1001')).toBeOnTheScreen();
    expect(screen.queryByTestId('revenue-record-REV-2026-4001')).toBeNull();
  });

  it('switches breakdown dimensions', async () => {
    await renderRevenue();
    expect(screen.getByTestId('revenue-breakdown-card')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('tab', { name: 'Region' }));
    expect(screen.getByText('Collected by region')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('tab', { name: 'Mineral' }));
    expect(screen.getByText('Collected by mineral')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('tab', { name: 'Licence type' }));
    expect(screen.getByText('Collected by licence type')).toBeOnTheScreen();
  });

  it('searches and filters transaction records and resets', async () => {
    await renderRevenue();
    const search = screen.getByTestId('revenue-search');
    await fireEvent.changeText(search, 'REV-2026-4004');
    expect(screen.getByTestId('revenue-record-REV-2026-4004')).toBeOnTheScreen();
    expect(screen.queryByTestId('revenue-record-REV-2026-4001')).toBeNull();

    await fireEvent.changeText(search, 'no-such-reference');
    expect(screen.getByTestId('revenue-empty')).toBeOnTheScreen();
    await fireEvent.press(screen.getByTestId('revenue-reset-filters'));
    expect(screen.getByTestId('revenue-record-REV-2026-4001')).toBeOnTheScreen();

    await fireEvent.press(screen.getByTestId('revenue-filter-status-outstanding'));
    expect(screen.getByTestId('revenue-record-REV-2026-4004')).toBeOnTheScreen();
    expect(screen.queryByTestId('revenue-record-REV-2026-4001')).toBeNull();

    await fireEvent.press(screen.getByTestId('revenue-reset-filters'));
    await fireEvent.press(screen.getByTestId('revenue-filter-region-amhara'));
    expect(screen.getByTestId('revenue-record-REV-2026-4003')).toBeOnTheScreen();
    expect(screen.queryByTestId('revenue-record-REV-2026-4001')).toBeNull();
  });

  it('opens a transaction detail screen and returns via Back', async () => {
    const app = await renderRevenue();
    await fireEvent.press(screen.getByTestId('revenue-record-REV-2026-4001'));
    expect(app.getPathname()).toBe('/revenue-transaction/REV-2026-4001');
    const detail = screen.getByTestId('revenue-transaction-detail');
    expect(within(detail).getAllByText('REV-2026-4001').length).toBeGreaterThan(0);
    expect(within(detail).getByText('ML-ET-2021-0142')).toBeOnTheScreen();
    expect(within(detail).getByText('Royalties')).toBeOnTheScreen();
    expect(within(detail).getAllByText('Paid').length).toBeGreaterThan(0);

    await fireEvent.press(screen.getByRole('button', { name: 'Back' }));
    expect(app.getPathname()).toBe('/revenue');
  });

  it('labels the module as illustrative and excludes payment workflows', async () => {
    await renderRevenue();
    expect(screen.getByText(/Not official Ministry financial records/)).toBeOnTheScreen();
    for (const label of ['Pay now', 'Initiate payment', 'Approve payment', 'Edit transaction']) {
      expect(screen.queryByText(label)).toBeNull();
    }
  });
});
