export interface Dossier {
  id: string;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface DossierRow extends Dossier {
  signal_count: number;
}

export interface DossierSignalRow {
  dossier_id: string;
  signal_id: string;
  notes: string;
  added_at: string;
}
