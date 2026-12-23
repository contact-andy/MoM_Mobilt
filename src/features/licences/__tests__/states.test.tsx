import { fireEvent, render, screen } from '@testing-library/react-native';

import { LicenceListScreen } from '../components/LicenceListScreen';

jest.mock('@/components/navigation', () => ({
  DrawerMenuButton: () => null,
}));

describe('LicenceListScreen states', () => {
  it('renders a loading skeleton when loading', async () => {
    await render(<LicenceListScreen onSelectLicence={jest.fn()} loading />);
    expect(screen.getByTestId('licence-loading')).toBeOnTheScreen();
  });

  it('renders an error state with retry when error is set', async () => {
    const onRetry = jest.fn();
    await render(
      <LicenceListScreen onSelectLicence={jest.fn()} error="Mock failure" onRetry={onRetry} />,
    );
    expect(screen.getByTestId('licence-error')).toBeOnTheScreen();
    await fireEvent.press(screen.getByText('Try again'));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
