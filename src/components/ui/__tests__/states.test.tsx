import { fireEvent, render, screen } from '@testing-library/react-native';

import { Skeleton } from '../Skeleton';
import { EmptyState, ErrorState, LoadingState } from '../state/StateViews';

describe('LoadingState', () => {
  it('announces loading as a progress region', async () => {
    await render(<LoadingState message="Loading licences" />);
    expect(screen.getByRole('progressbar', { name: 'Loading licences' })).toBeOnTheScreen();
    expect(screen.getByText('Loading licences')).toBeOnTheScreen();
  });

  it('renders placeholder lines when skeleton lines are requested', async () => {
    await render(
      <LoadingState message="Loading reports" skeletonLines={3} testID="skeleton-stack" />,
    );
    expect(screen.getByRole('progressbar', { name: 'Loading reports' })).toBeOnTheScreen();
    expect(screen.queryByText('Loading reports')).toBeNull();
  });
});

describe('EmptyState', () => {
  it('shows a title and message, and no action unless one is supplied', async () => {
    await render(<EmptyState title="No licences found" message="Try a different filter." />);
    expect(screen.getByText('No licences found')).toBeOnTheScreen();
    expect(screen.getByText('Try a different filter.')).toBeOnTheScreen();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('offers an action that fires its handler', async () => {
    const onAction = jest.fn();
    await render(<EmptyState title="No alerts" actionLabel="Refresh" onActionPress={onAction} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Refresh' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});

describe('ErrorState', () => {
  it('is announced as an alert with sensible default copy', async () => {
    await render(<ErrorState />);
    expect(screen.getByRole('alert', { name: 'Something went wrong' })).toBeOnTheScreen();
  });

  it('offers retry when a handler is supplied', async () => {
    const onRetry = jest.fn();
    await render(<ErrorState message="Network unavailable" onRetry={onRetry} />);
    expect(screen.getByText('Network unavailable')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('omits retry when no handler is supplied', async () => {
    await render(<ErrorState />);
    expect(screen.queryByRole('button')).toBeNull();
  });
});

describe('Skeleton', () => {
  it('renders as a decorative block with no accessible role', async () => {
    await render(<Skeleton height={20} testID="block" />);
    expect(screen.getByTestId('block', { includeHiddenElements: true })).toBeOnTheScreen();
    expect(screen.queryByRole('progressbar')).toBeNull();
  });
});
