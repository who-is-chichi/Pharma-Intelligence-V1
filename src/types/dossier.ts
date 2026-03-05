import type { Signal, SignalApiRow } from "./signal";
import { mapSignal } from "./signal";

export interface Dossier {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  signalCount: number;
}

export interface DossierEntry {
  dossierId: string;
  signalId: string;
  notes: string;
  addedAt: string;
  signal: Signal;
}

export interface DossierDetail extends Omit<Dossier, "signalCount"> {
  signals: DossierEntry[];
}

/** Shape returned by GET /api/dossiers list */
export interface DossierApiRow {
  id: string;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
  signal_count: number;
}

/** Shape returned by GET /api/dossiers/:id signals array */
export interface DossierSignalApiRow extends SignalApiRow {
  dossier_id: string;
  signal_id: string;
  notes: string;
  added_at: string;
}

export function mapDossier(row: DossierApiRow): Dossier {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    signalCount: row.signal_count,
  };
}

export function mapDossierEntry(row: DossierSignalApiRow): DossierEntry {
  return {
    dossierId: row.dossier_id,
    signalId: row.signal_id,
    notes: row.notes,
    addedAt: row.added_at,
    signal: mapSignal(row),
  };
}
