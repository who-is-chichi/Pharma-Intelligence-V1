import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const DB_PATH_OVERRIDE = process.env.DB_PATH;
const DB_DIR = path.join(__dirname, "../../data");
const DB_PATH = DB_PATH_OVERRIDE ?? path.join(DB_DIR, "pharma.db");

if (!DB_PATH_OVERRIDE && !fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

export const db = new Database(DB_PATH);

// Enable WAL mode for better performance
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS signals (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    summary TEXT NOT NULL,
    impact_metric TEXT NOT NULL,
    impact_delta TEXT NOT NULL,
    impact_value TEXT NOT NULL,
    impact_trend TEXT NOT NULL CHECK (impact_trend IN ('up', 'down')),
    severity TEXT NOT NULL CHECK (severity IN ('success', 'warn', 'danger')),
    confidence REAL NOT NULL,
    sources TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'market',
    is_saved INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS dossiers (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS dossier_signals (
    dossier_id TEXT NOT NULL REFERENCES dossiers(id) ON DELETE CASCADE,
    signal_id  TEXT NOT NULL REFERENCES signals(id)  ON DELETE CASCADE,
    notes      TEXT NOT NULL DEFAULT '',
    added_at   TEXT NOT NULL,
    PRIMARY KEY (dossier_id, signal_id)
  );

  CREATE TABLE IF NOT EXISTS alert_rules (
    id             TEXT PRIMARY KEY,
    name           TEXT NOT NULL,
    keywords       TEXT NOT NULL DEFAULT '[]',
    severities     TEXT NOT NULL DEFAULT '[]',
    categories     TEXT NOT NULL DEFAULT '[]',
    last_evaluated TEXT,
    created_at     TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS alerts (
    id              TEXT PRIMARY KEY,
    rule_id         TEXT NOT NULL REFERENCES alert_rules(id) ON DELETE CASCADE,
    signal_id       TEXT NOT NULL REFERENCES signals(id)     ON DELETE CASCADE,
    signal_title    TEXT NOT NULL,
    signal_severity TEXT NOT NULL,
    rule_name       TEXT NOT NULL,
    status          TEXT NOT NULL DEFAULT 'unread'
                      CHECK (status IN ('unread', 'read', 'dismissed')),
    created_at      TEXT NOT NULL,
    UNIQUE (rule_id, signal_id)
  );
`);
