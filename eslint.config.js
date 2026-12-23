const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier');

/**
 * ESLint flat configuration.
 *
 * - `eslint-config-expo/flat` provides the React Native / Expo / TypeScript rules.
 * - `eslint-config-prettier` is applied last to disable formatting rules that
 *   conflict with Prettier (the single source of truth for formatting).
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
      // Keep imports grouped and deterministic.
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
];
