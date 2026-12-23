const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier');

/**
 * Colour literals are banned outside the theme so every colour comes from a token.
 * Matches hex colours and CSS colour functions in string literals.
 */
const COLOUR_LITERAL_SELECTORS = [
  {
    selector: 'Literal[value=/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/]',
    message:
      'Hard-coded hex colour. Use a token from `@/constants/theme` (see docs/ui-ux-guidelines.md §18).',
  },
  {
    selector: 'Literal[value=/^(rgb|rgba|hsl|hsla)\\(/]',
    message:
      'Hard-coded CSS colour function. Use a token from `@/constants/theme` (see docs/ui-ux-guidelines.md §18).',
  },
];

/**
 * ESLint flat configuration.
 *
 * - `eslint-config-expo/flat` provides the React Native / Expo / TypeScript rules.
 * - `eslint-config-prettier` is applied last to disable formatting rules that conflict
 *   with Prettier, which remains the single source of truth for formatting.
 * - The colour guard (`no-restricted-syntax`) applies to all of `src/` except:
 *     • `src/constants/theme/**` — the token source of truth; and
 *     • `**\/__tests__/**`      — contrast fixtures that must state the colours under test.
 */
module.exports = [
  {
    ignores: [
      'node_modules/**',
      '.expo/**',
      'dist/**',
      'web-build/**',
      'coverage/**',
      'android/**',
      'ios/**',
      'assets/**',
      'expo-env.d.ts',
    ],
  },
  ...expoConfig,
  prettierConfig,
  {
    rules: {
      'import/order': [
        'warn',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/constants/theme/**', '**/__tests__/**'],
    rules: {
      'no-restricted-syntax': ['error', ...COLOUR_LITERAL_SELECTORS],
    },
  },
];
