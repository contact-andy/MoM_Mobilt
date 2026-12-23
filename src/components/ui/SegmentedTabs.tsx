import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { brand, surface, text as textColors } from '@/constants/theme/colors';
import { componentRadii } from '@/constants/theme/radii';
import { layout, spacing } from '@/constants/theme/spacing';

import { AppText } from './AppText';

export interface SegmentedTab<T extends string> {
  readonly value: T;
  readonly label: string;
  /** Optional count shown after the label, e.g. "Active (3,425)". */
  readonly count?: number;
}

export interface SegmentedTabsProps<T extends string> {
  readonly tabs: readonly SegmentedTab<T>[];
  readonly value: T;
  readonly onChange: (value: T) => void;
  /** Name of the tab group for screen readers, e.g. "Licence status". */
  readonly accessibilityLabel: string;
  readonly testID?: string;
}

/**
 * Horizontal pill tabs (approved mockup: All / Active / Expired / Suspended). The row
 * scrolls horizontally so long tab sets never truncate or wrap.
 */
export function SegmentedTabs<T extends string>({
  tabs,
  value,
  onChange,
  accessibilityLabel,
  testID,
}: SegmentedTabsProps<T>) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
      testID={testID}
    >
      {tabs.map((tab) => {
        const selected = tab.value === value;
        const label =
          tab.count === undefined ? tab.label : `${tab.label} (${formatCount(tab.count)})`;
        return (
          <Pressable
            key={tab.value}
            accessibilityRole="tab"
            accessibilityLabel={label}
            accessibilityState={{ selected }}
            onPress={() => onChange(tab.value)}
            hitSlop={spacing.xs}
            style={({ pressed }) => [
              styles.tab,
              selected ? styles.tabSelected : styles.tabIdle,
              { opacity: pressed ? 0.6 : 1 },
            ]}
          >
            <View accessible={false}>
              <AppText variant="label" color={selected ? textColors.onDark : textColors.primary}>
                {label}
              </AppText>
            </View>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

function formatCount(value: number): string {
  return value.toLocaleString('en-US');
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  tab: {
    minHeight: layout.buttonHeightSmall,
    paddingHorizontal: spacing.lg,
    borderRadius: componentRadii.tabs,
    justifyContent: 'center',
  },
  tabSelected: {
    backgroundColor: brand.goldInk,
  },
  tabIdle: {
    backgroundColor: surface.surface,
  },
});
