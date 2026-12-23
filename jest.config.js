const expoPreset = require('jest-expo/jest-preset');

/**
 * Jest configuration.
 *
 * The `jest-expo` preset already provides the SDK-correct React Native
 * environment, babel transform and `transformIgnorePatterns`, so those are
 * inherited rather than duplicated here.
 */
module.exports = {
  ...expoPreset,
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    ...expoPreset.moduleNameMapper,
    '^@/assets/(.*)$': '<rootDir>/assets/$1',
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  testMatch: ['**/__tests__/**/*.test.[jt]s?(x)', '**/?(*.)+(spec|test).[jt]s?(x)'],
  collectCoverageFrom: ['src/**/*.{ts,tsx}', '!src/**/__tests__/**', '!src/**/*.d.ts'],
};
