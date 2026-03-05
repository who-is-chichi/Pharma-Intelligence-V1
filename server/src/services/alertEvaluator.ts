import { db } from "../db/database";
import type { AlertRuleRow } from "../types/alert";

type SignalRow = { id: string; title: string; severity: string };

/**
 * Evaluate a single rule against signals.
 * Pass since=null to evaluate against ALL signals (used on rule creation).
 * Pass since=ISO string to only evaluate signals created after that timestamp (incremental).
 * Returns the number of new alerts inserted.
 */
export function evaluateRule(rule: AlertRuleRow, since: string | null): number {
  const keywords: string[] = JSON.parse(rule.keywords);
  const severities: string[] = JSON.parse(rule.severities);
  const categories: string[] = JSON.parse(rule.categories);

  const conditions: string[] = [];
  const params: unknown[] = [];

  // Keywords: match if title OR summary contains any keyword (OR within group)
  if (keywords.length > 0) {
    const kwClauses = keywords.map(() => "(title LIKE ? OR summary LIKE ?)").join(" OR ");
    conditions.push(`(${kwClauses})`);
    for (const kw of keywords) {
      params.push(`%${kw}%`, `%${kw}%`);
    }
  }

  // Severities: signal severity must be one of the specified values
  if (severities.length > 0) {
    conditions.push(`severity IN (${severities.map(() => "?").join(",")})`);
    params.push(...severities);
  }

  // Categories: signal category must be one of the specified values
  if (categories.length > 0) {
    conditions.push(`category IN (${categories.map(() => "?").join(",")})`);
    params.push(...categories);
  }

  // Incremental: only check signals newer than `since`
  if (since) {
    conditions.push(`created_at > ?`);
    params.push(since);
  }

  // Groups AND'd across dimensions; empty arrays = no constraint on that dimension
  const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const matchingSignals = db
    .prepare(`SELECT id, title, severity FROM signals ${where}`)
    .all(...params) as SignalRow[];

  if (matchingSignals.length === 0) {
    // Still update last_evaluated so next incremental run uses the correct cutoff
    const now = new Date().toISOString();
    db.prepare("UPDATE alert_rules SET last_evaluated = ? WHERE id = ?").run(now, rule.id);
    return 0;
  }

  const now = new Date().toISOString();
  const insertAlert = db.prepare(
    `INSERT OR IGNORE INTO alerts
       (id, rule_id, signal_id, signal_title, signal_severity, rule_name, status, created_at)
     VALUES (?, ?, ?, ?, ?, ?, 'unread', ?)`
  );

  const insertMany = db.transaction((signals: SignalRow[]) => {
    let count = 0;
    for (const signal of signals) {
      const result = insertAlert.run(
        crypto.randomUUID(),
        rule.id,
        signal.id,
        signal.title,
        signal.severity,
        rule.name,
        now
      );
      count += result.changes; // 0 if IGNORE'd (duplicate), 1 if inserted
    }
    return count;
  });

  const created = insertMany(matchingSignals) as number;

  db.prepare("UPDATE alert_rules SET last_evaluated = ? WHERE id = ?").run(now, rule.id);

  return created;
}

/**
 * Run all rules incrementally. Each rule uses its own last_evaluated as the cutoff.
 * Called by the hourly cron job.
 */
export function evaluateAllRules(): void {
  const rules = db.prepare("SELECT * FROM alert_rules").all() as AlertRuleRow[];
  for (const rule of rules) {
    evaluateRule(rule, rule.last_evaluated);
  }
}
