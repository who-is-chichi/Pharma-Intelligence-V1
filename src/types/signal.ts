export interface Signal {
  id: string;
  title: string;
  summary: string;
  impact: {
    metric: string;
    delta: string;
    impact: string;
    trend: "up" | "down";
    severity: "success" | "warn" | "danger";
  };
  confidence: number;
  sources: Array<{ domain: string; type: "article" | "document" | "social" | "other" }>;
  category: string;
  isSaved: boolean;
  createdAt: string;
  time: string; // relative time, derived on client
}

export interface SignalFilters {
  severity?: string[];
  metric?: string[];
  sort?: "time" | "confidence";
  page?: number;
  pageSize?: number;
}

/** Shape returned by the API (flat, snake_case) */
export interface SignalApiRow {
  id: string;
  title: string;
  summary: string;
  impact_metric: string;
  impact_delta: string;
  impact_value: string;
  impact_trend: "up" | "down";
  severity: "success" | "warn" | "danger";
  confidence: number;
  sources: string; // JSON string
  category: string;
  is_saved: number; // 0 | 1
  created_at: string;
}

/** Map flat API row to nested UI Signal */
export function mapSignal(row: SignalApiRow): Signal {
  return {
    id: row.id,
    title: row.title,
    summary: row.summary,
    impact: {
      metric: row.impact_metric,
      delta: row.impact_delta,
      impact: row.impact_value,
      trend: row.impact_trend,
      severity: row.severity,
    },
    confidence: row.confidence,
    sources: JSON.parse(row.sources) as Signal["sources"],
    category: row.category,
    isSaved: row.is_saved === 1,
    createdAt: row.created_at,
    time: relativeTime(row.created_at),
  };
}

function relativeTime(isoString: string): string {
  const diff = Date.now() - new Date(isoString).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
