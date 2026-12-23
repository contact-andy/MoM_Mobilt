import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { Divider } from '@/components/ui/Divider';
import { ListRow } from '@/components/ui/ListRow';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EmptyState } from '@/components/ui/state/StateViews';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { TextField } from '@/components/ui/TextField';
import { text as textColors } from '@/constants/theme/colors';
import { spacing } from '@/constants/theme/spacing';
import { PERIOD_OPTIONS } from '@/features/dashboard/mock';
import type { Tone } from '@/types/ui';

import {
  DEFAULT_REPORT_FILTERS,
  REPORT_REGIONS,
  REPORT_STATUSES,
  REPORT_TYPES,
  filterReports,
} from '../mock';
import type { ReportFilters, ReportRecord, ReportStatus } from '../types';

const STATUS_TONES: Record<ReportStatus, Tone> = {
  Due: 'neutral',
  Submitted: 'info',
  'In Review': 'gold',
  Approved: 'success',
  Rejected: 'danger',
  Overdue: 'warning',
};

export interface ReportListSectionProps {
  readonly reports: readonly ReportRecord[];
  readonly onSelectReport: (reference: string) => void;
}

/** Read-only report listing with search, filters and reset controls. */
export function ReportListSection({ reports, onSelectReport }: ReportListSectionProps) {
  const [filters, setFilters] = useState<ReportFilters>(DEFAULT_REPORT_FILTERS);
  const results = useMemo(() => filterReports(reports, filters), [reports, filters]);

  return (
    <View style={styles.stack} testID="report-list-section">
      <SectionHeader title="Reports" subtitle="Search and filter illustrative obligations" />
      <Card padding="md" testID="report-filter-panel">
        <TextField
          label="Search reports"
          value={filters.search}
          onChangeText={(search) => setFilters((prev) => ({ ...prev, search }))}
          placeholder="Reference, licence, holder, region"
          leftIcon="search-outline"
          variant="boxed"
          testID="report-search"
        />

        <AppText variant="overline" color={textColors.secondary} style={styles.groupLabel}>
          Status
        </AppText>
        <View style={styles.chipRow}>
          {(['All', ...REPORT_STATUSES] as const).map((value) => (
            <Chip
              key={value}
              label={value}
              selected={filters.status === value}
              onPress={() => setFilters((prev) => ({ ...prev, status: value }))}
              testID={`report-filter-status-${value.toLowerCase().replace(/\s+/g, '-')}`}
            />
          ))}
        </View>

        <AppText variant="overline" color={textColors.secondary} style={styles.groupLabel}>
          Report type
        </AppText>
        <View style={styles.chipRow}>
          {(['All', ...REPORT_TYPES] as const).map((value) => (
            <Chip
              key={value}
              label={value}
              selected={filters.reportType === value}
              onPress={() => setFilters((prev) => ({ ...prev, reportType: value }))}
              testID={`report-filter-type-${value.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
            />
          ))}
        </View>

        <AppText variant="overline" color={textColors.secondary} style={styles.groupLabel}>
          Region
        </AppText>
        <View style={styles.chipRow}>
          {['All', ...REPORT_REGIONS].map((value) => (
            <Chip
              key={value}
              label={value}
              selected={filters.region === value}
              onPress={() => setFilters((prev) => ({ ...prev, region: value }))}
              testID={`report-filter-region-${value.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
            />
          ))}
        </View>

        <AppText variant="overline" color={textColors.secondary} style={styles.groupLabel}>
          Reporting period
        </AppText>
        <View style={styles.chipRow}>
          <Chip
            label="All"
            selected={filters.period === 'All'}
            onPress={() => setFilters((prev) => ({ ...prev, period: 'All' }))}
            testID="report-filter-period-all"
          />
          {PERIOD_OPTIONS.map((option) => (
            <Chip
              key={option.value}
              label={option.label}
              selected={filters.period === option.value}
              onPress={() => setFilters((prev) => ({ ...prev, period: option.value }))}
              testID={`report-filter-period-${option.value}`}
            />
          ))}
        </View>

        <View style={styles.footerRow}>
          <AppText variant="caption" color={textColors.secondary}>
            {results.length} {results.length === 1 ? 'report' : 'reports'}
          </AppText>
          <Chip
            label="Reset filters"
            onPress={() => setFilters(DEFAULT_REPORT_FILTERS)}
            testID="report-reset-filters"
          />
        </View>
      </Card>

      {results.length === 0 ? (
        <EmptyState
          title="No matching reports"
          message="Try a different search term or reset your filters."
          actionLabel="Reset filters"
          onActionPress={() => setFilters(DEFAULT_REPORT_FILTERS)}
          testID="report-empty"
        />
      ) : (
        <Card padding="none" testID="report-record-list">
          {results.map((report, index) => (
            <View key={report.reference}>
              {index > 0 ? <Divider /> : null}
              <ListRow
                title={`${report.reference} · ${report.reportType}`}
                description={`${report.licenceNumber} · ${report.licenceHolder} · ${report.region} · ${report.reportingPeriod} · Due ${report.dueDate}`}
                trailing={
                  <StatusBadge label={report.status} tone={STATUS_TONES[report.status]} size="sm" />
                }
                onPress={() => onSelectReport(report.reference)}
                accessibilityHint={`Opens details for ${report.reference}`}
                testID={`report-record-${report.reference}`}
              />
            </View>
          ))}
        </Card>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: spacing.md,
  },
  groupLabel: {
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.md,
    gap: spacing.sm,
  },
});
