import { render, screen } from '@testing-library/react-native';

import { AppText } from '../AppText';
import { GradientSurface } from '../GradientSurface';
import { Icon } from '../Icon';
import { IconTile } from '../IconTile';
import { MetricCard } from '../MetricCard';
import { StatusBadge } from '../StatusBadge';

describe('StatusBadge', () => {
  it('always shows its text, so status is never conveyed by colour alone', async () => {
    await render(<StatusBadge label="Active" tone="success" />);
    expect(screen.getByText('Active')).toBeOnTheScreen();
    expect(screen.getByLabelText('Status: Active')).toBeOnTheScreen();
  });

  it('renders the dot decoratively without changing the accessible name', async () => {
    await render(<StatusBadge label="Expired" tone="danger" dot />);
    expect(screen.getByLabelText('Status: Expired')).toBeOnTheScreen();
  });
});

describe('MetricCard', () => {
  it('combines label, value and delta into one accessible name', async () => {
    await render(
      <MetricCard label="Active Licences" value="4,286" delta="3.2%" deltaDirection="up" />,
    );
    expect(screen.getByLabelText('Active Licences, 4,286, up 3.2%')).toBeOnTheScreen();
    expect(screen.getByText('3.2%')).toBeOnTheScreen();
  });

  it('describes a downward change in words, not colour', async () => {
    await render(<MetricCard label="Overdue Reports" value="12" delta="2" deltaDirection="down" />);
    expect(screen.getByLabelText('Overdue Reports, 12, down 2')).toBeOnTheScreen();
  });

  it('describes a flat change as no change', async () => {
    await render(
      <MetricCard label="Compliance Rate" value="91%" delta="0.0%" deltaDirection="flat" />,
    );
    expect(screen.getByLabelText('Compliance Rate, 91%, no change 0.0%')).toBeOnTheScreen();
  });

  it('renders without a delta when no comparison is supplied', async () => {
    await render(<MetricCard label="Total Revenue (ETB)" value="2.48B" caption="This month" />);
    expect(screen.getByText('This month')).toBeOnTheScreen();
    expect(screen.queryByText('up')).toBeNull();
  });
});

describe('IconTile and Icon', () => {
  it('hides decorative icons from assistive technology', async () => {
    await render(<Icon name="home-outline" />);
    expect(screen.queryByLabelText(/.+/)).toBeNull();
  });

  it('exposes a labelled icon to screen readers', async () => {
    await render(<Icon name="search" label="Search licences" />);
    expect(screen.getByLabelText('Search licences')).toBeOnTheScreen();
  });

  it('exposes the tile glyph by label when the tile carries information', async () => {
    await render(<IconTile icon="document-text-outline" tone="gold" label="Document" />);
    expect(screen.getByLabelText('Document')).toBeOnTheScreen();
  });
});

describe('GradientSurface', () => {
  it('renders its children above the gradient', async () => {
    await render(
      <GradientSurface variant="gold" testID="hero">
        <AppText variant="title" color="#FFFFFF">
          Mining Cadastre
        </AppText>
      </GradientSurface>,
    );
    expect(screen.getByTestId('hero')).toBeOnTheScreen();
    expect(screen.getByText('Mining Cadastre')).toBeOnTheScreen();
  });
});
