import { fireEvent, render, screen } from '@testing-library/react-native';

import { Button } from '../Button';
import { Chip } from '../Chip';
import { IconButton } from '../IconButton';
import { SegmentedTabs } from '../SegmentedTabs';

describe('Button', () => {
  it('renders a labelled button role with the label as its accessible name', async () => {
    await render(<Button label="Sign In" onPress={jest.fn()} />);
    expect(screen.getByRole('button', { name: 'Sign In' })).toBeOnTheScreen();
  });

  it('calls onPress when pressed', async () => {
    const onPress = jest.fn();
    await render(<Button label="Save" onPress={onPress} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Save' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does not fire when disabled and exposes the disabled state', async () => {
    const onPress = jest.fn();
    await render(<Button label="Submit" onPress={onPress} disabled />);
    const button = screen.getByRole('button', { name: 'Submit' });
    expect(button).toBeDisabled();
    await fireEvent.press(button);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('is busy and inert while loading, but keeps its name for screen readers', async () => {
    const onPress = jest.fn();
    await render(<Button label="Loading" onPress={onPress} loading />);
    const button = screen.getByRole('button', { name: 'Loading' });
    expect(button).toBeDisabled();
    expect(button.props.accessibilityState).toMatchObject({ busy: true });
    await fireEvent.press(button);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('exposes an accessibility hint when provided', async () => {
    await render(
      <Button label="Export" onPress={jest.fn()} accessibilityHint="Exports the current table" />,
    );
    expect(screen.getByRole('button', { name: 'Export' })).toHaveProp(
      'accessibilityHint',
      'Exports the current table',
    );
  });
});

describe('IconButton', () => {
  it('requires and exposes a label for icon-only controls', async () => {
    await render(
      <IconButton icon="notifications-outline" label="Notifications" onPress={jest.fn()} />,
    );
    expect(screen.getByRole('button', { name: 'Notifications' })).toBeOnTheScreen();
  });

  it('announces the badge count as part of its name', async () => {
    await render(
      <IconButton
        icon="notifications-outline"
        label="Notifications"
        badge={3}
        onPress={jest.fn()}
      />,
    );
    expect(screen.getByRole('button', { name: 'Notifications, 3 new' })).toBeOnTheScreen();
    expect(screen.getByText('3')).toBeOnTheScreen();
  });

  it('omits the badge when the count is zero', async () => {
    await render(
      <IconButton
        icon="notifications-outline"
        label="Notifications"
        badge={0}
        onPress={jest.fn()}
      />,
    );
    expect(screen.getByRole('button', { name: 'Notifications' })).toBeOnTheScreen();
    expect(screen.queryByText('0')).toBeNull();
  });

  it('fires onPress', async () => {
    const onPress = jest.fn();
    await render(<IconButton icon="search" label="Search" onPress={onPress} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Search' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

describe('Chip', () => {
  it('is a selectable button that reports its selected state', async () => {
    await render(<Chip label="Active" selected onPress={jest.fn()} />);
    const chip = screen.getByRole('button', { name: 'Active' });
    expect(chip.props.accessibilityState).toMatchObject({ selected: true });
  });

  it('renders without a button role when it has no handler', async () => {
    await render(<Chip label="This Month" showChevron />);
    expect(screen.getByText('This Month')).toBeOnTheScreen();
    expect(screen.queryByRole('button')).toBeNull();
  });
});

describe('SegmentedTabs', () => {
  type Status = 'all' | 'active' | 'expired';
  const tabs = [
    { value: 'all' as const, label: 'All', count: 4286 },
    { value: 'active' as const, label: 'Active', count: 3425 },
    { value: 'expired' as const, label: 'Expired', count: 361 },
  ];

  it('labels each tab with a formatted count and marks the selected tab', async () => {
    await render(
      <SegmentedTabs<Status>
        tabs={tabs}
        value="all"
        onChange={jest.fn()}
        accessibilityLabel="Licence status"
      />,
    );
    expect(screen.getByLabelText('Licence status')).toBeOnTheScreen();
    expect(screen.getByRole('tab', { name: 'All (4,286)' })).toHaveProp('accessibilityState', {
      selected: true,
    });
    expect(screen.getByRole('tab', { name: 'Active (3,425)' })).toHaveProp('accessibilityState', {
      selected: false,
    });
  });

  it('reports the chosen tab value', async () => {
    const onChange = jest.fn();
    await render(
      <SegmentedTabs<Status>
        tabs={tabs}
        value="all"
        onChange={onChange}
        accessibilityLabel="Licence status"
      />,
    );
    await fireEvent.press(screen.getByRole('tab', { name: 'Expired (361)' }));
    expect(onChange).toHaveBeenCalledWith('expired');
  });
});
