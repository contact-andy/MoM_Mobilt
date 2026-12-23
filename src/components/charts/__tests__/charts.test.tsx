import { fireEvent, render, screen } from '@testing-library/react-native';

import { AppText } from '@/components/ui/AppText';

import { ChartCard } from '../ChartCard';
import { ChartLegend } from '../ChartLegend';
import { ChartOverlay } from '../ChartOverlay';

describe('ChartCard', () => {
  it('renders the title as a heading with its textual summary', async () => {
    await render(
      <ChartCard title="Revenue Trend (ETB)" summary="Revenue rose across six months.">
        <AppText>plot</AppText>
      </ChartCard>,
    );
    expect(screen.getByRole('header', { name: 'Revenue Trend (ETB)' })).toBeOnTheScreen();
    expect(screen.getByText('Revenue rose across six months.')).toBeOnTheScreen();
    expect(screen.getByText('plot')).toBeOnTheScreen();
  });

  it('fires its action link', async () => {
    const onAction = jest.fn();
    await render(
      <ChartCard title="Revenue Breakdown" actionLabel="View all" onActionPress={onAction}>
        <AppText>plot</AppText>
      </ChartCard>,
    );
    await fireEvent.press(screen.getByRole('link', { name: 'View all Revenue Breakdown' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('replaces the body with an overlay state when one is set', async () => {
    const onRetry = jest.fn();
    await render(
      <ChartCard title="Performance" overlay="error" overlayMessage="Timed out" onRetry={onRetry}>
        <AppText>plot</AppText>
      </ChartCard>,
    );
    expect(screen.getByRole('alert', { name: 'Chart unavailable' })).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});

describe('ChartLegend', () => {
  it('renders each item with its label and value', async () => {
    await render(
      <ChartLegend
        accessibilityLabel="Revenue breakdown legend"
        items={[
          { label: 'Royalties', color: '#A05809', value: '1.48B (59.7%)' },
          { label: 'Licence Fees', color: '#071A33', shape: 'bar', value: '620M (25.0%)' },
        ]}
      />,
    );
    expect(screen.getByLabelText('Royalties: 1.48B (59.7%)')).toBeOnTheScreen();
    expect(screen.getByLabelText('Licence Fees: 620M (25.0%)')).toBeOnTheScreen();
  });
});

describe('ChartOverlay', () => {
  it.each([
    ['loading', 'Loading chart…'],
    ['empty', 'No data for this period'],
    ['error', 'Chart unavailable'],
  ] as const)('shows the %s state', async (state, text) => {
    await render(<ChartOverlay state={state} />);
    expect(screen.getByText(text)).toBeOnTheScreen();
  });
});
