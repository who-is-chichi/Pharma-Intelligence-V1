export interface Signal {
  id: string;
  title: string;
  summary: string;
  impact_metric: string;
  impact_delta: string;
  impact_value: string;
  impact_trend: "up" | "down";
  severity: "success" | "warn" | "danger";
  confidence: number;
  sources: string; // JSON string of Source[]
  category: string;
  is_saved: number; // 0 | 1
  created_at: string; // ISO timestamp
}

export interface Source {
  domain: string;
  type: "article" | "document" | "social" | "other";
}
