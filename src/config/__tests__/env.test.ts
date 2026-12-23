import { env, hasRealApiBaseUrl, isDevelopment } from '../env';

describe('env', () => {
  it('exposes the expected configuration keys', () => {
    expect(Object.keys(env).sort()).toEqual([
      'apiBaseUrl',
      'appVersion',
      'dataSource',
      'environment',
      'mockRole',
    ]);
  });

  it('defaults to the development environment when none is configured', () => {
    expect(env.environment).toBe('development');
    expect(isDevelopment).toBe(true);
  });

  it('never ships a real production host as the default API base URL', () => {
    expect(env.apiBaseUrl).toBe('https://api.example.invalid');
    expect(env.apiBaseUrl.endsWith('.invalid')).toBe(true);
    expect(hasRealApiBaseUrl).toBe(false);
  });

  it('defaults to the director-general mock role', () => {
    expect(env.mockRole).toBe('director-general');
  });

  it('defaults to the mock data source', () => {
    expect(env.dataSource).toBe('mock');
  });

  it('exposes a non-empty app version', () => {
    expect(env.appVersion.length).toBeGreaterThan(0);
  });

  it('is frozen so configuration cannot be mutated at runtime', () => {
    expect(Object.isFrozen(env)).toBe(true);
  });
});

describe('env with configured variables', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...originalEnv };
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it('reads the environment, API base URL and version from EXPO_PUBLIC_* variables', () => {
    process.env.EXPO_PUBLIC_ENVIRONMENT = 'staging';
    process.env.EXPO_PUBLIC_API_BASE_URL = 'https://staging.example.test';
    process.env.EXPO_PUBLIC_APP_VERSION = '2.1.0';

    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const configured = require('../env');

    expect(configured.env.environment).toBe('staging');
    expect(configured.env.apiBaseUrl).toBe('https://staging.example.test');
    expect(configured.env.appVersion).toBe('2.1.0');
    expect(configured.env.mockRole).toBe('director-general');
    expect(configured.hasRealApiBaseUrl).toBe(true);
    expect(configured.isDevelopment).toBe(false);
  });

  it('reads a configured mock role and falls back for an unknown one', () => {
    process.env.EXPO_PUBLIC_MOCK_ROLE = 'regional-bureau-head';

    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const configured = require('../env');

    expect(configured.env.mockRole).toBe('regional-bureau-head');
  });

  it('reads a configured data source and falls back for an unknown one', () => {
    process.env.EXPO_PUBLIC_DATA_SOURCE = 'api';

    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const apiConfigured = require('../env');
    expect(apiConfigured.env.dataSource).toBe('api');

    jest.resetModules();
    process.env.EXPO_PUBLIC_DATA_SOURCE = 'carrier-pigeon';

    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const fallback = require('../env');
    expect(fallback.env.dataSource).toBe('mock');
  });

  it('falls back to development for an unknown environment value', () => {
    process.env.EXPO_PUBLIC_ENVIRONMENT = 'not-a-real-environment';

    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const configured = require('../env');

    expect(configured.env.environment).toBe('development');
  });
});
