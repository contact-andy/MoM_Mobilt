/**
 * Colour tokens — the single source of truth for the Mining Cadastre visual identity.
 *
 * Values come from `docs/ui-ux-guidelines.md` §3, cross-checked against the approved
 * mockup (`design/approved/Mining Ministry App Dashboard Mockup.png`) and the Mining
 * Cadastre portal identity (gold + dark navy).
 *
 * Accessibility rules baked into this file (see `docs/ui-ux-guidelines.md` §15):
 *
 * - `brand.gold` (#C59620) is a BRAND FILL / DECORATIVE colour. It reaches only
 *   2.71:1 as text on white and 2.71:1 with white text, so it must never carry
 *   readable text.
 * - `brand.goldInk` (#8A6410) is the accessible gold for text, links and any
 *   gold surface that carries white text (5.37:1 against white).
 * - `brand.goldDeep` (#A05809) is used for icon glyphs on `brand.goldSoft` tiles (4.93:1).
 * - `text.secondary` is #5E6E86 rather than the documented #64748B so that supporting
 *   text also passes AA on the page background #F6F8FA (4.87:1); #64748B only reaches
 *   4.47:1 there. The documented value is kept as `text.secondaryMuted` for decorative
 *   use on white surfaces.
 * - `text.tertiary` is decorative / disabled only (2.56:1) and must never carry
 *   readable supporting text.
 *
 * No component may hard-code a colour; the ESLint configuration enforces this.
 */

/** Brand palette — gold and dark navy, per the Ministry identity. */
export const brand = {
  /** Primary brand accent. Fills and decorative elements only. */
  gold: '#C59620',
  /** Deeper ochre. Gradient start and icon glyph on `goldSoft`. */
  goldDeep: '#A05809',
  /** Accessible gold for text, links and white-on-gold interactive surfaces. */
  goldInk: '#8A6410',
  /** Soft gold tint used behind icon glyphs and badges. */
  goldSoft: '#FCF4E4',
  /** Muted gold used as the active navigation item fill on navy. */
  goldMuted: '#7C5A15',
  /**
   * Brand gradient stops for hero panels. Derived from the approved mockup's measured
   * `#966D15 → #B48118`, but the light stop is darkened to `goldInk` because white text
   * on `#B48118` measures only 3.45 : 1 (decision D12, recorded in plans/02).
   * Both stops give white text ≥ 5.37 : 1.
   */
  goldGradient: ['#7C5A15', '#8A6410'],
  /** Primary dark surface. Navigation and strong contrast areas. */
  navy: '#071A33',
  /** Drawer / navigation surface (measured from the approved mockup). */
  navySurface: '#111C29',
  /** Raised navy surface and navy hairlines. */
  navySoft: '#16243A',
} as const;

/** Backgrounds and surfaces. */
export const surface = {
  /** App background. */
  background: '#F6F8FA',
  /** Cards, sheets, list rows. */
  surface: '#FFFFFF',
  /** Inset areas and progress tracks. */
  sunken: '#EEF2F6',
  /** Muted fill for chips, inactive tabs and skeletons. */
  muted: '#F1F5F9',
  /** Scrim behind modals and the drawer. */
  overlay: 'rgba(7, 26, 51, 0.45)',
} as const;

/** Text colours. */
export const text = {
  /** Headings and primary content. */
  primary: '#172033',
  /** Supporting text. Accessible on both `surface.surface` and `surface.background`. */
  secondary: '#5E6E86',
  /** Decorative / disabled text only. Not for readable content. */
  tertiary: '#94A3B8',
  /** Text on navy or other dark surfaces. */
  onDark: '#FFFFFF',
  /** Muted text on navy. */
  onDarkMuted: 'rgba(255, 255, 255, 0.68)',
  /** Textual link colour. */
  link: brand.goldInk,
} as const;

/** Borders and separators. */
export const border = {
  /** Hairline separator and default card outline. Decorative. */
  default: '#E2E8F0',
  /** Boundary for controls where the outline is the only cue (3.61:1 on white). */
  strong: '#7A8899',
  /** Focus ring. `goldInk` (5.37:1) rather than `gold` (2.71:1) to meet the 3:1 non-text rule. */
  focus: brand.goldInk,
} as const;

/**
 * Semantic status colours.
 *
 * Each tone exposes three roles:
 * - base   — icons, dots and graphical indicators (large text / non-text use only
 *            when the ratio is below 4.5:1);
 * - soft   — tinted background behind a badge or state block;
 * - text   — readable text colour on `soft` and on white.
 */
export const semantic = {
  success: '#16A34A',
  successSoft: '#E7F9F0',
  successText: '#0B743F',
  warning: '#D97706',
  warningSoft: '#FDF1E3',
  warningText: '#9A5A05',
  danger: '#DC2626',
  dangerSoft: '#FDECEC',
  dangerText: '#B3261E',
  info: '#2563EB',
  infoSoft: '#E8EFFC',
  infoText: '#1D4ED8',
  neutral: '#64748B',
  neutralSoft: '#F1F5F9',
  neutralText: '#475569',
  gold: brand.gold,
  goldSoft: brand.goldSoft,
  goldText: brand.goldInk,
} as const;

/**
 * Chart series and axis colours.
 *
 * Series are non-text graphics and must reach 3 : 1 against the white surface (WCAG 1.4.11).
 * The approved mockup's `#C59620` line measures 2.71 : 1, so the first series uses
 * `goldDeep` (5.39 : 1). Each series is also distinguished by a legend label and marker
 * shape, not colour alone.
 */
export const chart = {
  /** Ordered data series palette. */
  series: [brand.goldDeep, brand.navy, '#64748B', '#2563EB'],
  /** Horizontal / vertical grid lines. Decorative. */
  grid: '#E2E8F0',
  /** Axis tick labels. */
  axisLabel: '#5E6E86',
} as const;

/**
 * The complete colour map.
 *
 * Prefer the named exports (`brand`, `surface`, `text`, `border`, `semantic`, `chart`)
 * when a single family is needed; use `colors` when a whole palette is required.
 */
export const colors = {
  brand,
  surface,
  text,
  border,
  semantic,
  chart,
  /** Fully transparent. Explicit so components never need a literal. */
  transparent: 'transparent',
} as const;

export type Colors = typeof colors;
