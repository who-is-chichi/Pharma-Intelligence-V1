import { useState, useEffect, useCallback } from "react";
import { api, ApiError } from "../lib/api/client";
import { type Alert, type AlertApiRow, mapAlert } from "../types/alert";

export interface AlertFilters {
  status?: string[];
  severity?: string[];
}

interface UseAlertsResult {
  alerts: Alert[];
  isLoading: boolean;
  error: string | null;
  total: number;
  refetch: () => void;
}

export function useAlerts(filters: AlertFilters = {}): UseAlertsResult {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [tick, setTick] = useState(0);

  const refetch = useCallback(() => setTick((t) => t + 1), []);

  const statusKey = filters.status?.join(",") ?? "";
  const severityKey = filters.severity?.join(",") ?? "";

  useEffect(() => {
    let cancelled = false;

    async function fetchAlerts() {
      setIsLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams();
        if (filters.status?.length) params.set("status", filters.status.join(","));
        if (filters.severity?.length) params.set("severity", filters.severity.join(","));

        const qs = params.toString();
        const data = await api.get<{ data: AlertApiRow[]; total: number }>(
          `/alerts${qs ? `?${qs}` : ""}`
        );

        if (!cancelled) {
          setAlerts(data.data.map(mapAlert));
          setTotal(data.total);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.statusText : "Failed to load alerts");
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    fetchAlerts();
    return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusKey, severityKey, tick]);

  return { alerts, isLoading, error, total, refetch };
}
