import { useState, useEffect, useCallback } from "react";
import { api, ApiError } from "../lib/api/client";
import { type Signal, type SignalFilters, type SignalApiRow, mapSignal } from "../types/signal";
import type { PaginatedResponse } from "../types/api";

interface UseSignalsResult {
  signals: Signal[];
  isLoading: boolean;
  error: string | null;
  total: number;
  refetch: () => void;
}

export function useSignals(filters: SignalFilters = {}): UseSignalsResult {
  const [signals, setSignals] = useState<Signal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [tick, setTick] = useState(0);

  const refetch = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    let cancelled = false;

    async function fetchSignals() {
      setIsLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams();

        if (filters.severity?.length) {
          params.set("severity", filters.severity.join(","));
        }
        if (filters.metric?.length) {
          params.set("metric", filters.metric.join(","));
        }
        if (filters.sort) {
          params.set("sort", filters.sort);
        }
        if (filters.page) {
          params.set("page", String(filters.page));
        }
        if (filters.pageSize) {
          params.set("pageSize", String(filters.pageSize));
        }

        const qs = params.toString();
        const data = await api.get<PaginatedResponse<SignalApiRow>>(
          `/signals${qs ? `?${qs}` : ""}`,
        );

        if (!cancelled) {
          const mapped = data.data.map(mapSignal);
          setSignals((prev) => (filters.page && filters.page > 1 ? [...prev, ...mapped] : mapped));
          setTotal(data.total);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.statusText : "Failed to load signals");
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchSignals();
    return () => {
      cancelled = true;
    };
  }, [
    // Stringify arrays for stable dependency comparison
    filters.severity?.join(","),
    filters.metric?.join(","),
    filters.sort,
    filters.page,
    filters.pageSize,
    tick,
  ]);

  return { signals, isLoading, error, total, refetch };
}
