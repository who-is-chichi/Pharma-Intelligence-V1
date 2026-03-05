import { useState, useEffect, useCallback } from "react";
import { api, ApiError } from "../lib/api/client";
import { type AlertRule, type AlertRuleApiRow, mapAlertRule } from "../types/alert";

interface UseAlertRulesResult {
  rules: AlertRule[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useAlertRules(): UseAlertRulesResult {
  const [rules, setRules] = useState<AlertRule[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  const refetch = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    let cancelled = false;

    async function fetchRules() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await api.get<{ data: AlertRuleApiRow[]; total: number }>("/alert-rules");
        if (!cancelled) {
          setRules(data.data.map(mapAlertRule));
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.statusText : "Failed to load alert rules");
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    fetchRules();
    return () => { cancelled = true; };
  }, [tick]);

  return { rules, isLoading, error, refetch };
}
