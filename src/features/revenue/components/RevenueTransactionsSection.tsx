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
import type { Tone } from '@/types/ui';

import { formatEtb } from '../format';
import {
  DEFAULT_REVENUE_FILTERS,
  REVENUE_CATEGORIES,
  REVENUE_REGIONS,
  filterRevenueTransactions,
} from '../mock';
import type { RevenueFilters, RevenueTransaction } from '../types';

export interface RevenueTransactionsSectionProps {
  readonly transactions: readonly RevenueTransaction[];
  readonly onSelectTransaction: (reference: string) => void;
}

const statusTones: Record<RevenueTransaction['status'], Tone> = {
  Paid: 'success',
  Outstanding: 'warning',
};

/** Read-only listing of period revenue records with search and basic filters. */
export function RevenueTransactionsSection({
  transactions,
  onSelectTransaction,
}: RevenueTransactionsSectionProps) {
  const [filters, setFilters] = useState<RevenueFilters>(DEFAULT_REVENUE_FILTERS);
  const results = useMemo(
    () => filterRevenueTransactions(transactions, filters),
    [transactions, filters],
  );

  return (
    <View style={styles.stack} testID="revenue-transactions-section">
      <SectionHeader title="Revenue records" subtitle="Read-only illustrative transactions" />
      <Card padding="md">
        <TextField
          label="Search records"
          value={filters.search}
          onChangeText={(search) => setFilters((prev) => ({ ...prev, search }))}
          placeholder="Reference, licence, category, region"
          leftIcon="search-outline"
          variant="boxed"
          testID="revenue-search"
        />

        <AppText variant="overline" color={textColors.secondary} style={styles.groupLabel}>
          Payment status
        </AppText>
        <View style={styles.chipRow}>
          {(['All', 'Paid', 'Outstanding'] as const).map((value) => (
            <Chip
              key={value}
              label={value}
              selected={filters.status === value}
              onPress={() => setFilters((prev) => ({ ...prev, status: value }))}
              testID={`revenue-filter-status-${value.toLowerCase()}`}
            />
          ))}
        </View>

        <AppText variant="overline" color={textColors.secondary} style={styles.groupLabel}>
          Category
        </AppText>
        <View style={styles.chipRow}>
          {['All', ...REVENUE_CATEGORIES.map((c) => c.label)].map((label) => (
            <Chip
              key={label}
              label={label}
              selected={
                filters.category === 'All'
                  ? label === 'All'
                  : REVENUE_CATEGORIES.find((c) => c.key === filters.category)?.label === label
              }
              onPress={() => {
                const match = REVENUE_CATEGORIES.find((c) => c.label === label);
                setFilters((prev) => ({ ...prev, category: match ? match.key : 'All' }));
              }}
              testID={`revenue-filter-category-${label.toLowerCase().replace(/[^a-z]+/g, '-')}`}
            />
          ))}
        </View>

        <AppText variant="overline" color={textColors.secondary} style={styles.groupLabel}>
          Region
        </AppText>
        <View style={styles.chipRow}>
          {['All', ...REVENUE_REGIONS].map((value) => (
            <Chip
              key={value}
              label={value}
              selected={filters.region === value}
              onPress={() => setFilters((prev) => ({ ...prev, region: value }))}
              testID={`revenue-filter-region-${value.toLowerCase().replace(/[^a-z]+/g, '-')}`}
            />
          ))}
        </View>

        <View style={styles.footerRow}>
          <AppText variant="caption" color={textColors.secondary}>
            {results.length} {results.length === 1 ? 'record' : 'records'}
          </AppText>
          <Chip
            label="Reset filters"
            onPress={() => setFilters(DEFAULT_REVENUE_FILTERS)}
            testID="revenue-reset-filters"
          />
        </View>
      </Card>

      {results.length === 0 ? (
        <EmptyState
          title="No matching records"
          message="Try a different search term or reset your filters."
          actionLabel="Reset filters"
          onActionPress={() => setFilters(DEFAULT_REVENUE_FILTERS)}
          testID="revenue-empty"
        />
      ) : (
        <Card padding="none" testID="revenue-record-list">
          {results.map((transaction, index) => {
            const categoryLabel =
              REVENUE_CATEGORIES.find((c) => c.key === transaction.category)?.label ??
              transaction.category;
            return (
              <View key={transaction.reference}>
                {index > 0 ? <Divider /> : null}
                <ListRow
                  title={`${formatEtb(transaction.amount)} · ${transaction.reference}`}
                  description={`${transaction.date} · ${categoryLabel} · ${transaction.region}${
                    transaction.licenceNumber ? ` · ${transaction.licenceNumber}` : ''
                  }`}
                  trailing={
                    <StatusBadge
                      label={transaction.status}
                      tone={statusTones[transaction.status]}
                      size="sm"
                    />
                  }
                  onPress={() => onSelectTransaction(transaction.reference)}
                  accessibilityHint={`Opens details for ${transaction.reference}`}
                  testID={`revenue-record-${transaction.reference}`}
                />
              </View>
            );
          })}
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
