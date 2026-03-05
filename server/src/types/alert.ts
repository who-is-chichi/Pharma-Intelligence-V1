export interface AlertRuleRow {
  id: string;
  name: string;
  keywords: string;    // JSON string[]
  severities: string;  // JSON ("success"|"warn"|"danger")[]
  categories: string;  // JSON string[]
  last_evaluated: string | null;
  created_at: string;
}

export interface AlertRow {
  id: string;
  rule_id: string;
  signal_id: string;
  signal_title: string;
  signal_severity: "success" | "warn" | "danger";
  rule_name: string;
  status: "unread" | "read" | "dismissed";
  created_at: string;
}
