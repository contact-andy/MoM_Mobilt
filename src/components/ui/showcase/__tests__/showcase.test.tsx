import { render, screen } from '@testing-library/react-native';

import { DesignSystemShowcase } from '../DesignSystemShowcase';

describe('DesignSystemShowcase', () => {
  it('renders every component family without errors', async () => {
    await render(<DesignSystemShowcase />);
    expect(screen.getByLabelText('Design system showcase')).toBeOnTheScreen();
    for (const heading of [
      'Colour',
      'Typography',
      'Buttons',
      'Form fields',
      'Status and KPI',
      'Loading, empty and error states',
      'Chart containers',
    ]) {
      expect(screen.getByRole('header', { name: heading })).toBeOnTheScreen();
    }
  });
});
