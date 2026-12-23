import { ScrollView, StyleSheet, View, type ViewStyle } from 'react-native';

import {
  border,
  brand,
  chart,
  semantic,
  surface,
  text as textColors,
} from '@/constants/theme/colors';
import { componentRadii, radii } from '@/constants/theme/radii';
import { shadows } from '@/constants/theme/shadows';
import { layout, spacing } from '@/constants/theme/spacing';
import { fontSize, textStyles, type TextVariant } from '@/constants/theme/typography';

import { AppText } from '../AppText';

import { ComponentSections } from './ComponentSections';
import { ShowcaseSection } from './ShowcaseSection';

interface Swatch {
  readonly name: string;
  readonly value: string;
}

const swatchGroups: readonly { title: string; swatches: Swatch[] }[] = [
  {
    title: 'Brand',
    swatches: [
      { name: 'gold', value: brand.gold },
      { name: 'goldDeep', value: brand.goldDeep },
      { name: 'goldInk (text)', value: brand.goldInk },
      { name: 'goldSoft', value: brand.goldSoft },
      { name: 'goldMuted', value: brand.goldMuted },
      { name: 'navy', value: brand.navy },
      { name: 'navySurface', value: brand.navySurface },
    ],
  },
  {
    title: 'Surface and text',
    swatches: [
      { name: 'background', value: surface.background },
      { name: 'surface', value: surface.surface },
      { name: 'sunken', value: surface.sunken },
      { name: 'text.primary', value: textColors.primary },
      { name: 'text.secondary', value: textColors.secondary },
      { name: 'border.default', value: border.default },
      { name: 'border.strong', value: border.strong },
    ],
  },
  {
    title: 'Semantic',
    swatches: [
      { name: 'success', value: semantic.success },
      { name: 'successText', value: semantic.successText },
      { name: 'warning', value: semantic.warning },
      { name: 'warningText', value: semantic.warningText },
      { name: 'danger', value: semantic.danger },
      { name: 'dangerText', value: semantic.dangerText },
      { name: 'info', value: semantic.info },
      { name: 'infoText', value: semantic.infoText },
    ],
  },
  {
    title: 'Chart series',
    swatches: chart.series.map((value, index) => ({ name: `series ${index + 1}`, value })),
  },
];

const textVariants: TextVariant[] = [
  'display',
  'title',
  'heading',
  'subheading',
  'sectionTitle',
  'body',
  'bodySmall',
  'label',
  'caption',
  'overline',
  'kpiValue',
  'kpiLabel',
];

/** Fill style for a colour swatch. Kept outside JSX so the value is a plain parameter. */
function swatchFill(color: string): ViewStyle {
  return { backgroundColor: color };
}

/** Colour, typography, spacing, radius and elevation tokens. */
export function TokenSections() {
  return (
    <>
      <ShowcaseSection
        title="Colour"
        description="Brand fills and text colours are separated. Gold text uses goldInk, never brand gold."
      >
        {swatchGroups.map((group) => (
          <View key={group.title} style={styles.group}>
            <AppText variant="label" color={textColors.secondary}>
              {group.title}
            </AppText>
            <View style={styles.swatchRow}>
              {group.swatches.map((swatch) => (
                <View
                  key={swatch.name}
                  style={styles.swatch}
                  accessible
                  accessibilityLabel={`${swatch.name} ${swatch.value}`}
                >
                  <View style={[styles.swatchChip, swatchFill(swatch.value)]} />
                  <AppText variant="caption">{swatch.name}</AppText>
                  <AppText variant="caption" color={textColors.secondary}>
                    {swatch.value}
                  </AppText>
                </View>
              ))}
            </View>
          </View>
        ))}
      </ShowcaseSection>

      <ShowcaseSection
        title="Typography"
        description={`System sans-serif. Body text is ${fontSize.body} pt; OS scaling is capped at 1.3×.`}
      >
        {textVariants.map((variant) => (
          <View key={variant} style={styles.typeRow}>
            <AppText variant="overline" color={textColors.secondary}>
              {variant} · {textStyles[variant].fontSize} pt
            </AppText>
            <AppText variant={variant}>Mining Cadastre 4,286</AppText>
          </View>
        ))}
      </ShowcaseSection>

      <ShowcaseSection
        title="Spacing, radius and elevation"
        description="Built on a 4 pt base unit."
      >
        <View style={styles.spacingRow}>
          {[spacing.xs, spacing.sm, spacing.md, spacing.lg, spacing.xl, spacing.xxl].map(
            (value) => (
              <View key={value} style={styles.spacingItem}>
                <View style={[styles.spacingBar, { width: value }]} />
                <AppText variant="caption">{value} pt</AppText>
              </View>
            ),
          )}
        </View>
        <View style={styles.elevationRow}>
          {(
            [
              ['card', componentRadii.card, shadows.card],
              ['raised', radii.xl, shadows.raised],
              ['overlay', radii.xl, shadows.overlay],
            ] as const
          ).map(([name, radius, shadow]) => (
            <View key={name} style={[styles.elevationSample, { borderRadius: radius }, shadow]}>
              <AppText variant="caption">{name}</AppText>
              <AppText variant="caption" color={textColors.secondary}>
                radius {radius}
              </AppText>
            </View>
          ))}
        </View>
        <AppText variant="caption" color={textColors.secondary}>
          Minimum touch target: {layout.touchTarget} pt. Button height: {layout.buttonHeight} pt.
        </AppText>
      </ShowcaseSection>
    </>
  );
}

/** Root of the development-only design-system showcase. */
export function DesignSystemShowcase() {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      accessibilityLabel="Design system showcase"
    >
      <AppText variant="display">Design system</AppText>
      <AppText variant="bodySmall" color={textColors.secondary}>
        Development-only component gallery. This route is not part of production navigation.
      </AppText>
      <TokenSections />
      <ComponentSections />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: surface.background,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.giant,
  },
  group: {
    gap: spacing.sm,
    paddingBottom: spacing.md,
  },
  swatchRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  swatch: {
    width: 96,
    gap: spacing.xxs,
  },
  swatchChip: {
    height: layout.buttonHeight,
    borderRadius: radii.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: border.default,
  },
  typeRow: {
    gap: spacing.xxs,
  },
  spacingRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.md,
  },
  spacingItem: {
    alignItems: 'flex-start',
    gap: spacing.xs,
  },
  spacingBar: {
    height: spacing.sm,
    borderRadius: radii.xs,
    backgroundColor: brand.goldDeep,
  },
  elevationRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
  },
  elevationSample: {
    width: 120,
    height: layout.iconTile * 2,
    padding: spacing.md,
    backgroundColor: surface.surface,
    justifyContent: 'space-between',
  },
});
