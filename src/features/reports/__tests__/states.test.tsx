import { fireEvent, render, screen } from '@testing-library/react-native';

import { ComplianceSection } from '../components/ComplianceSection';
import { ReportsScreen } from '../components/ReportsScreen';
import { getComplianceSnapshot } from '../mock';

jest.mock('@/components/navigation', () => ({
  DrawerMenuButton: () => null,
}));

describe('ReportsScreen states', () => {
  it('renders a loading skeleton when loading', async () => {
    await render(<ReportsScreen onSelectReport={jest.fn()} loading />);
    expect(screen.getByTestId('reports-loading')).toBeOnTheScreen();
  });

  it('renders an error state with retry when error is set', async () => {
    const onRetry = jest.fn();
    await render(
      <ReportsScreen onSelectReport={jest.fn()} error="Mock failure" onRetry={onRetry} />,
    );
    expect(screen.getByTestId('reports-error')).toBeOnTheScreen();
    await fireEvent.press(screen.getByText('Try again'));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('renders empty compliance chart overlays when there are no reports', async () => {
    await render(
      <ComplianceSection snapshot={getComplianceSnapshot([])} onSelectReport={jest.fn()} />,
    );
    expect(screen.getByText('No reports in this dataset.')).toBeOnTheScreen();
    expect(screen.getByText('No regional data available.')).toBeOnTheScreen();
    expect(screen.getByText('No reporting trend data available.')).toBeOnTheScreen();
  });
});
