import { useState } from 'react';
import { View } from 'react-native';

import { ChartCard, ChartLegend } from '@/components/charts';
import { brand, text as textColors } from '@/constants/theme/colors';
import { spacing } from '@/constants/theme/spacing';

import { AppText } from '../AppText';
import { Avatar } from '../Avatar';
import { Banner } from '../Banner';
import { Button, type ButtonVariant } from '../Button';
import { Card } from '../Card';
import { Chip } from '../Chip';
import { GradientSurface } from '../GradientSurface';
import { IconButton } from '../IconButton';
import { IconTile } from '../IconTile';
import { ListRow } from '../ListRow';
import { MetricCard } from '../MetricCard';
import { ProgressBar } from '../ProgressBar';
import { ScreenHeader } from '../ScreenHeader';
import { SectionHeader } from '../SectionHeader';
import { SegmentedTabs } from '../SegmentedTabs';
import { Skeleton } from '../Skeleton';
import { EmptyState, ErrorState, LoadingState } from '../state/StateViews';
import { StatusBadge } from '../StatusBadge';
import { TextField } from '../TextField';

import { ShowcaseSection } from './ShowcaseSection';

const buttonVariants: ButtonVariant[] = ['primary', 'secondary', 'outline', 'ghost', 'danger'];

const licenceTabs = [
  { value: 'all', label: 'All', count: 4286 },
  { value: 'active', label: 'Active', count: 3425 },
  { value: 'expired', label: 'Expired', count: 361 },
  { value: 'suspended', label: 'Suspended', count: 128 },
] as const;

type LicenceTab = (typeof licenceTabs)[number]['value'];

/**
 * Interactive gallery of every shipped component and its variants. The values shown are
 * illustrative fixtures for layout review only. They are not business data.
 */
export function ComponentSections() {
  const [tab, setTab] = useState<LicenceTab>('all');
  const [query, setQuery] = useState('');
  const [password, setPassword] = useState('');
  const [chip, setChip] = useState(true);

  return (
    <>
      <ShowcaseSection
        title="Buttons"
        description="Minimum 44 pt touch target. Loading and disabled states are inert."
      >
        <View style={{ gap: spacing.sm }}>
          {buttonVariants.map((variant) => (
            <Button
              key={variant}
              label={`${variant} button`}
              variant={variant}
              onPress={() => undefined}
            />
          ))}
        </View>
        <View
          style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, alignItems: 'center' }}
        >
          <Button label="Small" size="sm" onPress={() => undefined} />
          <Button
            label="With icon"
            icon="download-outline"
            variant="outline"
            onPress={() => undefined}
          />
          <Button label="Loading" loading onPress={() => undefined} />
          <Button label="Disabled" disabled onPress={() => undefined} />
        </View>
        <Button label="Full width primary" fullWidth onPress={() => undefined} />
        <View style={{ flexDirection: 'row', gap: spacing.md, alignItems: 'center' }}>
          <IconButton icon="menu" label="Open menu" onPress={() => undefined} />
          <IconButton
            icon="notifications-outline"
            label="Notifications"
            badge={3}
            onPress={() => undefined}
          />
          <IconButton icon="search" label="Search" variant="surface" onPress={() => undefined} />
          <IconButton icon="filter" label="Filter" disabled onPress={() => undefined} />
        </View>
      </ShowcaseSection>

      <ShowcaseSection
        title="Chips and tabs"
        description="Selected tabs use goldInk with white text (5.37 : 1)."
      >
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
          <Chip label="This Month" showChevron onPress={() => undefined} />
          <Chip
            label="Oromia"
            selected={chip}
            onPress={() => setChip((c) => !c)}
            icon="location-outline"
          />
          <Chip label="Static tag" />
        </View>
        <SegmentedTabs<LicenceTab>
          tabs={licenceTabs}
          value={tab}
          onChange={setTab}
          accessibilityLabel="Licence status"
        />
      </ShowcaseSection>

      <ShowcaseSection
        title="Form fields"
        description="Underline matches the approved login. Boxed suits dense forms."
      >
        <TextField
          label="Email"
          value={query}
          onChangeText={setQuery}
          placeholder="Enter your email"
          leftIcon="mail-outline"
          helperText="Used for sign-in and notifications"
        />
        <TextField
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
          secure
          error={
            password.length > 0 && password.length < 8 ? 'Use at least 8 characters' : undefined
          }
        />
        <TextField
          label="Region"
          value="Oromia"
          onChangeText={() => undefined}
          variant="boxed"
          disabled
        />
      </ShowcaseSection>

      <ShowcaseSection title="Cards and headers">
        <ScreenHeader
          title="Licences"
          onBack={() => undefined}
          rightSlot={<IconButton icon="search" label="Search" onPress={() => undefined} />}
        />
        <Card>
          <SectionHeader
            title="By Licence Type"
            actionLabel="View all"
            onActionPress={() => undefined}
          />
          <View style={{ marginTop: spacing.sm }}>
            <ListRow
              title="Exploration Licence"
              icon="search-outline"
              trailing={<AppText variant="label">1,240</AppText>}
            />
            <ListRow
              title="Document Library"
              description="Access policy documents"
              icon="document-text-outline"
              onPress={() => undefined}
            />
          </View>
        </Card>
        <Card variant="elevated" padding="md">
          <AppText variant="bodySmall">Elevated card (raised shadow)</AppText>
        </Card>
        <Card variant="flat" padding="sm">
          <AppText variant="bodySmall">Flat card (no border)</AppText>
        </Card>
        <GradientSurface variant="gold">
          <AppText variant="overline" color={textColors.onDark}>
            Ministry of Mines
          </AppText>
          <AppText variant="title" color={textColors.onDark}>
            Executive Monitor
          </AppText>
        </GradientSurface>
        <GradientSurface variant="navy">
          <AppText variant="subheading" color={textColors.onDark}>
            Navigation surface
          </AppText>
        </GradientSurface>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
          <Avatar initials="HO" label="Higher Officer" />
          <IconTile icon="document-text-outline" tone="gold" label="Documents" />
          <IconTile icon="checkmark-done-outline" tone="success" />
          <IconTile icon="warning-outline" tone="warning" />
        </View>
        <ProgressBar label="Oromia" valueLabel="31.5%" progress={0.315} />
        <ProgressBar label="Tigray" valueLabel="16.9%" progress={0.169} tone="success" />
      </ShowcaseSection>

      <ShowcaseSection title="Status and KPI">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
          <StatusBadge label="Active" tone="success" dot />
          <StatusBadge label="Pending review" tone="warning" />
          <StatusBadge label="Rejected" tone="danger" />
          <StatusBadge label="Information" tone="info" />
          <StatusBadge label="Suspended" tone="neutral" />
          <StatusBadge label="Gold" tone="gold" size="sm" />
        </View>
        <View style={{ flexDirection: 'row', gap: spacing.md }}>
          <View style={{ flex: 1 }}>
            <MetricCard
              label="Active Licences"
              value="4,286"
              delta="3.2%"
              deltaDirection="up"
              icon="document-outline"
            />
          </View>
          <View style={{ flex: 1 }}>
            <MetricCard
              label="Overdue Reports"
              value="12"
              delta="2"
              deltaDirection="up"
              deltaTone="danger"
              icon="time-outline"
              size="compact"
            />
          </View>
        </View>
        <Banner
          tone="info"
          title="Data refreshed"
          message="Figures reflect the latest synchronised snapshot."
        />
        <Banner
          tone="warning"
          title="Report due soon"
          message="Quarterly environmental report is due in 3 days."
          actionLabel="Review"
          onActionPress={() => undefined}
        />
        <Banner
          tone="danger"
          title="Licence expired"
          message="EL-2024-00125 expired on 12 Aug 2026."
        />
        <Banner tone="success" title="Submission received" />
      </ShowcaseSection>

      <ShowcaseSection
        title="Loading, empty and error states"
        description="Every data-driven surface must define these three states."
      >
        <Card>
          <LoadingState message="Loading licences" />
        </Card>
        <Card>
          <LoadingState skeletonLines={3} />
        </Card>
        <Card>
          <Skeleton height={48} />
        </Card>
        <Card>
          <EmptyState
            title="No licences match"
            message="Try a different status or region."
            actionLabel="Clear filters"
            onActionPress={() => undefined}
          />
        </Card>
        <Card>
          <ErrorState
            message="Network unavailable. Check your connection."
            onRetry={() => undefined}
          />
        </Card>
      </ShowcaseSection>

      <ShowcaseSection
        title="Chart containers"
        description="The plot is supplied by the chart library, chosen in Phase 3 (Q3). The layout below is a placeholder."
      >
        <ChartCard
          title="Performance Trend"
          actionLabel="This Month"
          onActionPress={() => undefined}
          legend={
            <ChartLegend
              accessibilityLabel="Performance trend legend"
              items={[
                { label: 'Licences', color: brand.goldDeep, shape: 'line' },
                { label: 'Reports', color: brand.navy, shape: 'line' },
              ]}
            />
          }
          summary="Reports rose from 20 to 72 across six months."
        >
          <AppText variant="bodySmall">Plot area</AppText>
        </ChartCard>
        <ChartCard title="Revenue Trend (ETB)" overlay="loading" />
        <ChartCard
          title="Regional Ranking"
          overlay="empty"
          overlayMessage="No regional data for this period."
        />
        <ChartCard
          title="Revenue Breakdown"
          overlay="error"
          overlayMessage="Revenue data could not be loaded."
          onRetry={() => undefined}
        />
      </ShowcaseSection>

      <AppText variant="caption" color={textColors.secondary}>
        Fixtures above are illustrative only and are not business data.
      </AppText>
    </>
  );
}
