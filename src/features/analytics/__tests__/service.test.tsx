import { render, renderHook, screen } from '@testing-library/react-native';

import { DataSourceBadge } from '@/components/ui/DataSourceBadge';
import { getRequestedDataSource, resolveDataService } from '@/services/data-source';

import { DEFAULT_ANALYTICS_PERIOD, DEFAULT_ANALYTICS_SCOPE, buildAnalyticsSnapshot } from '../mock';
import { analyticsDataSource, useAnalyticsSnapshot } from '../service';

const params = { period: DEFAULT_ANALYTICS_PERIOD, scope: DEFAULT_ANALYTICS_SCOPE };

describe('analytics data source', () => {
  it('serves illustrative data from the mock source by default', () => {
    expect(getRequestedDataSource()).toBe('mock');
    const service = resolveDataService(analyticsDataSource, 'mock');
    expect(service.source).toBe('mock');
    expect(service.fetch(params)).toEqual(buildAnalyticsSnapshot(params));
  });

  it('falls back to mock data while the analytics API contract is unavailable', async () => {
    expect(analyticsDataSource.api.available).toBe(false);
    expect(resolveDataService(analyticsDataSource, 'api').source).toBe('mock');
    await expect(analyticsDataSource.api.fetch(params)).rejects.toMatchObject({
      kind: 'contract',
    });
  });

  it('exposes the snapshot through the shared query hook', async () => {
    const { result } = await renderHook(() => useAnalyticsSnapshot(params));
    expect(result.current.source).toBe('mock');
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
    expect(result.current.data?.period).toBe(DEFAULT_ANALYTICS_PERIOD);
    expect(result.current.data?.regionalPerformance.length).toBeGreaterThan(0);
  });
});

describe('data source badge', () => {
  it('distinguishes illustrative from live data', async () => {
    await render(<DataSourceBadge source="mock" />);
    expect(screen.getByText('Illustrative data')).toBeOnTheScreen();
  });

  it('labels API-backed data as live', async () => {
    await render(<DataSourceBadge source="api" />);
    expect(screen.getByText('Live backend data')).toBeOnTheScreen();
  });

  it('flags an unavailable API fallback', async () => {
    await render(<DataSourceBadge source="mock" fallback />);
    expect(screen.getByText('Illustrative data (API unavailable)')).toBeOnTheScreen();
  });
});
