import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import { MOCK_ALERTS } from './mock';
import type { AlertRecord } from './types';

export interface AlertsStateValue {
  readonly alerts: readonly AlertRecord[];
  readonly unreadCount: number;
  readonly criticalCount: number;
  readonly markAsRead: (id: string) => void;
  readonly markAsUnread: (id: string) => void;
  readonly markAllAsRead: () => void;
}

const AlertsContext = createContext<AlertsStateValue | null>(null);

function createInitialValue(): AlertsStateValue {
  const alerts = MOCK_ALERTS;
  return {
    alerts,
    unreadCount: alerts.filter((alert) => !alert.isRead).length,
    criticalCount: alerts.filter((alert) => alert.priority === 'Critical').length,
    markAsRead: () => undefined,
    markAsUnread: () => undefined,
    markAllAsRead: () => undefined,
  };
}

const fallbackValue = createInitialValue();

/** Local in-memory read-state store for illustrative alerts (no backend). */
export function AlertsProvider({ children }: { readonly children: ReactNode }) {
  const [alerts, setAlerts] = useState<readonly AlertRecord[]>(MOCK_ALERTS);

  const markAsRead = useCallback((id: string) => {
    setAlerts((prev) =>
      prev.map((alert) => (alert.id === id ? { ...alert, isRead: true } : alert)),
    );
  }, []);

  const markAsUnread = useCallback((id: string) => {
    setAlerts((prev) =>
      prev.map((alert) => (alert.id === id ? { ...alert, isRead: false } : alert)),
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setAlerts((prev) => prev.map((alert) => (alert.isRead ? alert : { ...alert, isRead: true })));
  }, []);

  const value = useMemo<AlertsStateValue>(
    () => ({
      alerts,
      unreadCount: alerts.filter((alert) => !alert.isRead).length,
      criticalCount: alerts.filter((alert) => alert.priority === 'Critical').length,
      markAsRead,
      markAsUnread,
      markAllAsRead,
    }),
    [alerts, markAsRead, markAsUnread, markAllAsRead],
  );

  return <AlertsContext.Provider value={value}>{children}</AlertsContext.Provider>;
}

/**
 * Returns the shared alert read state, or the initial illustrative snapshot when rendered
 * outside the provider (e.g. isolated drawer tests).
 */
export function useAlertsState(): AlertsStateValue {
  return useContext(AlertsContext) ?? fallbackValue;
}
