import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import { getFallbackAlertRecords, useAlertRecords } from './service';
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
  const alerts = getFallbackAlertRecords();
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

/**
 * Local in-memory read-state store for illustrative alerts (no backend).
 *
 * Records come from the alerts data source; read state is a client-side overlay
 * so marking an alert read never mutates the shared fixture.
 */
export function AlertsProvider({ children }: { readonly children: ReactNode }) {
  const { data } = useAlertRecords();
  const records = useMemo(() => data ?? [], [data]);
  const [readOverrides, setReadOverrides] = useState<Record<string, boolean>>({});

  const alerts = useMemo(
    () =>
      records.map((alert) => {
        const override = readOverrides[alert.id];
        return override === undefined ? alert : { ...alert, isRead: override };
      }),
    [records, readOverrides],
  );

  const markAsRead = useCallback((id: string) => {
    setReadOverrides((prev) => ({ ...prev, [id]: true }));
  }, []);

  const markAsUnread = useCallback((id: string) => {
    setReadOverrides((prev) => ({ ...prev, [id]: false }));
  }, []);

  const markAllAsRead = useCallback(() => {
    setReadOverrides(
      Object.fromEntries(records.map((alert) => [alert.id, true])) as Record<string, boolean>,
    );
  }, [records]);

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
