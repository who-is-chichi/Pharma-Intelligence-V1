import { useState, useEffect, useCallback } from "react";
import { api, ApiError } from "../lib/api/client";
import {
  type Dossier,
  type DossierDetail,
  type DossierApiRow,
  type DossierSignalApiRow,
  mapDossier,
  mapDossierEntry,
} from "../types/dossier";

interface UseDossiersResult {
  dossiers: Dossier[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useDossiers(): UseDossiersResult {
  const [dossiers, setDossiers] = useState<Dossier[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  const refetch = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    let cancelled = false;

    async function fetchDossiers() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await api.get<{ data: DossierApiRow[]; total: number }>("/dossiers");
        if (!cancelled) {
          setDossiers(data.data.map(mapDossier));
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.statusText : "Failed to load dossiers");
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchDossiers();
    return () => {
      cancelled = true;
    };
  }, [tick]);

  return { dossiers, isLoading, error, refetch };
}

interface UseDossierResult {
  dossier: DossierDetail | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useDossier(id: string | null): UseDossierResult {
  const [dossier, setDossier] = useState<DossierDetail | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  const refetch = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    if (!id) {
      setDossier(null);
      return;
    }

    let cancelled = false;

    async function fetchDossier() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await api.get<{
          data: DossierApiRow & { signals: DossierSignalApiRow[] };
        }>(`/dossiers/${id}`);

        if (!cancelled) {
          const { signals, ...rest } = data.data;
          setDossier({
            id: rest.id,
            name: rest.name,
            description: rest.description,
            createdAt: rest.created_at,
            updatedAt: rest.updated_at,
            signals: signals.map(mapDossierEntry),
          });
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.statusText : "Failed to load dossier");
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchDossier();
    return () => {
      cancelled = true;
    };
  }, [id, tick]);

  return { dossier, isLoading, error, refetch };
}
