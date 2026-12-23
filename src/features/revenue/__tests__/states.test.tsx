import { fireEvent, render, screen } from '@testing-library/react-native';

import { RevenueScreen } from '../components/RevenueScreen';
import { RevenueTrendSection } from '../components/RevenueTrendSection';
import { getRevenueSnapshot } from '../mock';
import type { RevenueSnapshot } from '../types';

jest.mock('@/components/navigation', () => ({
  DrawerMenuButton: () => null,
}));

describe('RevenueScreen states', () => {
  it('renders a loading skeleton when loading', async () => {
    await render(<RevenueScreen onSelectTransaction={jest.fn()} loading />);
    expect(screen.getByTestId('revenue-loading')).toBeOnTheScreen();
  });

  it('renders an error state with retry when error is set', async () => {
    const onRetry = jest.fn();
    await render(
      <RevenueScreen onSelectTransaction={jest.fn()} error="Mock failure" onRetry={onRetry} />,
    );
    expect(screen.getByTestId('revenue-error')).toBeOnTheScreen();
    await fireEvent.press(screen.getByText('Try again'));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('shows an empty state when the trend has no records', async () => {
    const base = getRevenueSnapshot('q3-2026');
    const empty: RevenueSnapshot = {
      ...base,
      collected: 0,
      outstanding: 0,
      byCategory: base.byCategory.map((c) => ({ ...c, amount: 0 })),
      byRegion: [],
      byMineral: [],
      byLicenceType: [],
      monthly: [],
      transactions: [],
    };
    await render(<RevenueTrendSection snapshot={empty} />);
    expect(screen.getByText('No monthly collection records for this period.')).toBeOnTheScreen();
  });
});
