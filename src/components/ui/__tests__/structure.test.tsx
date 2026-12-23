import { fireEvent, render, screen } from '@testing-library/react-native';

import { AppText, MAX_FONT_SIZE_MULTIPLIER } from '../AppText';
import { Avatar } from '../Avatar';
import { Banner } from '../Banner';
import { Card } from '../Card';
import { ListRow } from '../ListRow';
import { ProgressBar } from '../ProgressBar';
import { ScreenHeader } from '../ScreenHeader';
import { SectionHeader } from '../SectionHeader';

describe('AppText', () => {
  it('caps OS font scaling at the agreed multiplier (decision D7)', async () => {
    await render(<AppText variant="body">Scaled</AppText>);
    expect(screen.getByText('Scaled')).toHaveProp(
      'maxFontSizeMultiplier',
      MAX_FONT_SIZE_MULTIPLIER,
    );
  });

  it('defaults to the primary text colour and accepts an explicit colour', async () => {
    await render(
      <>
        <AppText>Default</AppText>
        <AppText color="#8A6410">Link</AppText>
      </>,
    );
    expect(screen.getByText('Default')).toHaveStyle({ color: '#172033' });
    expect(screen.getByText('Link')).toHaveStyle({ color: '#8A6410' });
  });
});

describe('Card', () => {
  it('renders children without a button role when not pressable', async () => {
    await render(
      <Card>
        <AppText>Content</AppText>
      </Card>,
    );
    expect(screen.getByText('Content')).toBeOnTheScreen();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('becomes a button when given a press handler', async () => {
    const onPress = jest.fn();
    await render(
      <Card onPress={onPress} accessibilityLabel="Licence EL-2024-00125">
        <AppText>Card body</AppText>
      </Card>,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Licence EL-2024-00125' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

describe('SectionHeader', () => {
  it('renders the title as a heading', async () => {
    await render(<SectionHeader title="By Licence Type" />);
    expect(screen.getByRole('header', { name: 'By Licence Type' })).toBeOnTheScreen();
  });

  it('renders a link action that fires its handler', async () => {
    const onAction = jest.fn();
    await render(
      <SectionHeader title="Recent Licences" actionLabel="View all" onActionPress={onAction} />,
    );
    await fireEvent.press(screen.getByRole('link', { name: 'View all Recent Licences' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});

describe('ScreenHeader', () => {
  it('renders a back button that fires onBack', async () => {
    const onBack = jest.fn();
    await render(<ScreenHeader title="Licences" onBack={onBack} />);
    expect(screen.getByRole('header', { name: 'Licences' })).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Back' }));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('renders trailing controls', async () => {
    await render(<ScreenHeader title="Dashboard" rightSlot={<AppText>Actions</AppText>} />);
    expect(screen.getByText('Actions')).toBeOnTheScreen();
  });
});

describe('ListRow', () => {
  it('is a button with a combined name when pressable', async () => {
    const onPress = jest.fn();
    await render(
      <ListRow
        title="Document Library"
        description="Access policy documents"
        icon="document-text-outline"
        onPress={onPress}
      />,
    );
    await fireEvent.press(
      screen.getByRole('button', { name: 'Document Library, Access policy documents' }),
    );
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('renders trailing content in place of the chevron', async () => {
    await render(<ListRow title="Exploration Licence" trailing={<AppText>1,240</AppText>} />);
    expect(screen.getByText('1,240')).toBeOnTheScreen();
  });
});

describe('ProgressBar', () => {
  it('exposes the clamped percentage as its accessible value', async () => {
    await render(<ProgressBar progress={1.4} label="Oromia" valueLabel="780M" />);
    const bar = screen.getByRole('progressbar', { name: 'Oromia' });
    expect(bar.props.accessibilityValue).toMatchObject({
      min: 0,
      max: 100,
      now: 100,
      text: '780M',
    });
  });

  it('treats non-finite progress as zero', async () => {
    await render(<ProgressBar progress={Number.NaN} label="Amhara" />);
    expect(
      screen.getByRole('progressbar', { name: 'Amhara' }).props.accessibilityValue,
    ).toMatchObject({
      now: 0,
    });
  });
});

describe('Avatar', () => {
  it('shows up to two uppercase initials', async () => {
    await render(<Avatar initials="ho" label="Higher Officer" />);
    expect(screen.getByText('HO')).toBeOnTheScreen();
    expect(screen.getByRole('image', { name: 'Higher Officer' })).toBeOnTheScreen();
  });
});

describe('Banner', () => {
  it('announces danger banners as alerts and fires its action', async () => {
    const onAction = jest.fn();
    await render(
      <Banner
        tone="danger"
        title="Report overdue"
        message="Q3 environmental report is 12 days late"
        actionLabel="Review"
        onActionPress={onAction}
      />,
    );
    expect(screen.getByRole('alert', { name: 'Report overdue' })).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Review' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('uses a summary role for informational banners', async () => {
    await render(<Banner tone="info" title="Data refreshed" />);
    expect(screen.getByRole('summary', { name: 'Data refreshed' })).toBeOnTheScreen();
  });
});
