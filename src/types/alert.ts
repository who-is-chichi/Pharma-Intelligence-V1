// ── API row shapes (snake_case, from backend) ─────────────────────

export interface AlertApiRow {
  id: string;
  rule_id: string;
  signal_id: string;
  signal_title: string;
  signal_severity: "success" | "warn" | "danger";
  rule_name: string;
  status: "unread" | "read" | "dismissed";
  created_at: string;
}

export interface AlertRuleApiRow {
  id: string;
  name: string;
  keywords: string;    // JSON string[]
  severities: string;  // JSON string[]
  categories: string;  // JSON string[]
  last_evaluated: string | null;
  created_at: string;
}

// ── UI types (camelCase) ──────────────────────────────────────────

export interface Alert {
  id: string;
  ruleId: string;
  signalId: string;
  signalTitle: string;
  signalSeverity: "success" | "warn" | "danger";
  ruleName: string;
  status: "unread" | "read" | "dismissed";
  createdAt: string;
  time: string; // relative, derived on client
}

export interface AlertRule {
  id: string;
  name: string;
  keywords: string[];
  severities: string[];
  categories: string[];
  lastEvaluated: string | null;
  createdAt: string;
}

// ── Severity display config ───────────────────────────────────────

export const SEVERITY_DISPLAY = {
  danger:  { label: "Critical", className: "bg-red-500/15 text-red-400 border-red-500/30" },
  warn:    { label: "Warning",  className: "bg-amber-500/15 text-amber-400 border-amber-500/30" },
  success: { label: "Info",     className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" },
} as const;

// ── Mapper functions ──────────────────────────────────────────────

function relativeTime(isoString: string): string {
  const diff = Date.now() - new Date(isoString).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function mapAlert(row: AlertApiRow): Alert {
  return {
    id: row.id,
    ruleId: row.rule_id,
    signalId: row.signal_id,
    signalTitle: row.signal_title,
    signalSeverity: row.signal_severity,
    ruleName: row.rule_name,
    status: row.status,
    createdAt: row.created_at,
    time: relativeTime(row.created_at),
  };
}

export function mapAlertRule(row: AlertRuleApiRow): AlertRule {
  return {
    id: row.id,
    name: row.name,
    keywords: JSON.parse(row.keywords) as string[],
    severities: JSON.parse(row.severities) as string[],
    categories: JSON.parse(row.categories) as string[],
    lastEvaluated: row.last_evaluated,
    createdAt: row.created_at,
  };
}
