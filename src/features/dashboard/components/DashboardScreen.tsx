import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DrawerMenuButton, navigateTo } from '@/components/navigation';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { IconButton } from '@/components/ui/IconButton';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LoadingState } from '@/components/ui/state/StateViews';
import { surface, text as textColors } from '@/constants/theme/colors';
import { layout, spacing } from '@/constants/theme/spacing';

import { periodLabel, scopeLabel } from '../format';
import { DEFAULT_PERIOD, DEFAULT_SCOPE, PERIOD_OPTIONS, SCOPE_OPTIONS } from '../mock';
import { useDashboardSnapshot } from '../service';
import type { DashboardPeriod, DashboardScope } from '../types';

import { KpiGrid } from './KpiGrid';
import { LicenceStatusCard } from './LicenceStatusCard';
import { RecentAlertsCard } from './RecentAlertsCard';
import { RegionalPerformanceCard } from './RegionalPerformanceCard';
import { ReportStatusCard } from './ReportStatusCard';
import { RevenueBreakdownCard } from './RevenueBreakdownCard';
import { TrendCard } from './TrendCard';

/**
 * Executive dashboard.
 *
 * All figures are illustrative mock data. Period and scope selection update the
 * displayed snapshot locally; no backend or real Ministry data is used.
 */
export function DashboardScreen() {
  const [period, setPeriod] = useState<DashboardPeriod>(DEFAULT_PERIOD);
  const [scope, setScope] = useState<DashboardScope>(DEFAULT_SCOPE);
  const [showPeriod, setShowPeriod] = useState(false);
  const [showScope, setShowScope] = useState(false);

  const { data: snapshot } = useDashboardSnapshot(period, scope);

  if (!snapshot) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScreenHeader title="Dashboard" leftSlot={<DrawerMenuButton />} style={styles.header} />
        <LoadingState message="Loading dashboard…" skeletonLines={4} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScreenHeader
        title="Dashboard"
        subtitle="Mining Cadastre Executive Monitor"
        leftSlot={<DrawerMenuButton />}
        rightSlot={
          <View style={styles.headerActions}>
            <IconButton
              icon="notifications-outline"
              label="Open notifications"
              onPress={() => navigateTo('/alerts')}
              testID="dashboard-open-alerts"
            />
          </View>
        }
        style={styles.header}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        testID="dashboard-scroll"
      >
        <Card padding="lg">
          <View style={styles.welcomeRow}>
            <View style={styles.welcomeText}>
              <AppText variant="overline" color={textColors.secondary}>
                Ministry of Mines, Ethiopia
              </AppText>
              <AppText variant="heading" color={textColors.primary}>
                Executive overview
              </AppText>
              <AppText variant="bodySmall" color={textColors.secondary}>
                Illustrative mock data · As of {snapshot.asOfLabel}
              </AppText>
            </View>
          </View>

          <View style={styles.filters}>
            <Chip
              label={`Period: ${periodLabel(period)}`}
              icon="calendar-outline"
              showChevron
              selected={showPeriod}
              onPress={() => {
                setShowPeriod((v) => !v);
                setShowScope(false);
              }}
              accessibilityHint="Shows reporting period options"
              testID="dashboard-period-chip"
            />
            <Chip
              label={`Scope: ${scopeLabel(scope)}`}
              icon="location-outline"
              showChevron
              selected={showScope}
              onPress={() => {
                setShowScope((v) => !v);
                setShowPeriod(false);
              }}
              accessibilityHint="Shows data scope options"
              testID="dashboard-scope-chip"
            />
          </View>

          {showPeriod ? (
            <View style={styles.optionRow} testID="dashboard-period-options">
              {PERIOD_OPTIONS.map((option) => (
                <Chip
                  key={option.value}
                  label={option.label}
                  selected={option.value === period}
                  onPress={() => {
                    setPeriod(option.value);
                    setShowPeriod(false);
                  }}
                  accessibilityHint={`Set period to ${option.label}`}
                  testID={`period-${option.value}`}
                />
              ))}
            </View>
          ) : null}

          {showScope ? (
            <View style={styles.optionRow} testID="dashboard-scope-options">
              {SCOPE_OPTIONS.map((option) => (
                <Chip
                  key={option.value}
                  label={option.label}
                  selected={option.value === scope}
                  onPress={() => {
                    setScope(option.value);
                    setShowScope(false);
                  }}
                  accessibilityHint={`Set scope to ${option.label}`}
                  testID={`scope-${option.value}`}
                />
              ))}
            </View>
          ) : null}
        </Card>

        <SectionHeader title="Key indicators" subtitle="Licence, revenue and reporting signals" />
        <KpiGrid kpis={snapshot.kpis} />

        <LicenceStatusCard
          summary={snapshot.licences}
          onViewAll={() => navigateTo('/(app)/(tabs)/licences')}
        />

        <RevenueBreakdownCard
          summary={snapshot.revenue}
          onViewAll={() => navigateTo('/(app)/(tabs)/revenue')}
        />

        <TrendCard trend={snapshot.trend} periodLabel={periodLabel(period)} />

        <ReportStatusCard
          summary={snapshot.reports}
          onViewAll={() => navigateTo('/(app)/(tabs)/reports')}
        />

        <RegionalPerformanceCard regional={snapshot.regional} scopeLabel={scopeLabel(scope)} />

        <RecentAlertsCard
          alerts={snapshot.alerts}
          onViewAll={() => navigateTo('/alerts')}
          onSelect={(href) => navigateTo(href)}
        />

        <AppText variant="caption" color={textColors.tertiary} style={styles.footer}>
          Figures shown are illustrative mock data for product development and review only.
        </AppText>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: surface.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    gap: layout.sectionGap,
    paddingBottom: spacing.giant,
  },
  welcomeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  welcomeText: {
    flex: 1,
    gap: spacing.xxs,
  },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  optionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  footer: {
    marginTop: spacing.sm,
  },
});
