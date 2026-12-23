import { act, renderHook } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { DEFAULT_ALERT_COUNTS, MOCK_ALERTS } from '../mock';
import { AlertsProvider, useAlertsState } from '../state';

function wrapper({ children }: { children: ReactNode }) {
  return <AlertsProvider>{children}</AlertsProvider>;
}

describe('local alert read state', () => {
  it('starts from illustrative unread counts', async () => {
    const { result } = await renderHook(() => useAlertsState(), { wrapper });
    expect(result.current.alerts).toHaveLength(DEFAULT_ALERT_COUNTS.total);
    expect(result.current.unreadCount).toBe(DEFAULT_ALERT_COUNTS.unread);
    expect(result.current.criticalCount).toBe(DEFAULT_ALERT_COUNTS.critical);
  });

  it('marks an unread alert as read and back as unread', async () => {
    const { result } = await renderHook(() => useAlertsState(), { wrapper });
    const target = MOCK_ALERTS.find((alert) => !alert.isRead);
    expect(target).toBeDefined();
    const id = target?.id ?? '';

    await act(async () => result.current.markAsRead(id));
    expect(result.current.alerts.find((a) => a.id === id)?.isRead).toBe(true);
    expect(result.current.unreadCount).toBe(DEFAULT_ALERT_COUNTS.unread - 1);

    await act(async () => result.current.markAsUnread(id));
    expect(result.current.alerts.find((a) => a.id === id)?.isRead).toBe(false);
    expect(result.current.unreadCount).toBe(DEFAULT_ALERT_COUNTS.unread);
  });

  it('marks all alerts as read and keeps counts consistent', async () => {
    const { result } = await renderHook(() => useAlertsState(), { wrapper });
    await act(async () => result.current.markAllAsRead());
    expect(result.current.unreadCount).toBe(0);
    expect(result.current.alerts.every((a) => a.isRead)).toBe(true);
    expect(result.current.criticalCount).toBe(DEFAULT_ALERT_COUNTS.critical);
  });
});
