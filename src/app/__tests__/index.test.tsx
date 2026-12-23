import { render, screen } from '@testing-library/react-native';

import ScaffoldScreen from '../index';

describe('ScaffoldScreen', () => {
  it('renders the Phase 0 placeholder', async () => {
    await render(<ScaffoldScreen />);

    expect(screen.getByText('Scaffold')).toBeOnTheScreen();
    expect(screen.getByText('Phase 0 complete')).toBeOnTheScreen();
  });
});
