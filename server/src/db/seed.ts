import "dotenv/config";
import { db } from "./database";

const now = new Date();
const hoursAgo = (h: number) => new Date(now.getTime() - h * 60 * 60 * 1000).toISOString();
const daysAgo = (d: number) => new Date(now.getTime() - d * 24 * 60 * 60 * 1000).toISOString();

const seedSignals = [
  // --- Original 5 mock signals (exact data from SignalsFeed.tsx) ---
  {
    id: "1",
    title: "Competitor B announces accelerated Phase III enrollment",
    summary:
      "Enrollment completed 6 months ahead of schedule with N=847. FDA fast-track designation granted. Potential market entry Q2 2026.",
    impact_metric: "Share",
    impact_delta: "-3-5pts",
    impact_value: "$120-180M risk",
    impact_trend: "down",
    severity: "danger",
    confidence: 0.82,
    sources: JSON.stringify([
      { domain: "clinicaltrials.gov", type: "document" },
      { domain: "Reuters", type: "article" },
    ]),
    category: "clinical",
    is_saved: 0,
    created_at: hoursAgo(0.2),
  },
  {
    id: "2",
    title: "CMS draft coverage decision favors expanded indications",
    summary:
      "Proposed NCD includes 2L and 3L use for our TA. Public comment period closes Nov 15. Final decision expected Q1 2026.",
    impact_metric: "Access",
    impact_delta: "+12-18pts",
    impact_value: "$240-320M upside",
    impact_trend: "up",
    severity: "success",
    confidence: 0.71,
    sources: JSON.stringify([
      { domain: "CMS.gov", type: "document" },
      { domain: "Fierce Pharma", type: "article" },
    ]),
    category: "regulatory",
    is_saved: 0,
    created_at: hoursAgo(2),
  },
  {
    id: "3",
    title: "KOL sentiment shift detected across oncology conferences",
    summary:
      "Analysis of 34 presentations at ESMO shows 28% increase in mentions of efficacy concerns for Drug A vs. safety profile emphasis.",
    impact_metric: "Share",
    impact_delta: "-1-2pts",
    impact_value: "$45-70M risk",
    impact_trend: "down",
    severity: "warn",
    confidence: 0.65,
    sources: JSON.stringify([
      { domain: "ESMO 2025", type: "document" },
      { domain: "Medscape", type: "article" },
      { domain: "Twitter/X", type: "social" },
    ]),
    category: "market",
    is_saved: 0,
    created_at: daysAgo(1),
  },
  {
    id: "4",
    title: "Major payer (Anthem) adds prior auth requirement",
    summary:
      "Effective Jan 1, 2026 for all 1L indications. Step therapy mandates generic alternative trial. Appeal pathway requires biomarker test.",
    impact_metric: "Access",
    impact_delta: "-8-12pts",
    impact_value: "$95-140M risk",
    impact_trend: "down",
    severity: "danger",
    confidence: 0.88,
    sources: JSON.stringify([
      { domain: "Anthem policy portal", type: "document" },
      { domain: "MM&M", type: "article" },
    ]),
    category: "payer",
    is_saved: 0,
    created_at: hoursAgo(4),
  },
  {
    id: "5",
    title: "Positive real-world evidence from EU registries published",
    summary:
      "N=2,340 patient cohort shows 18% better progression-free survival vs. standard of care. Data supports expanded label application.",
    impact_metric: "Share",
    impact_delta: "+2-4pts",
    impact_value: "$80-120M upside",
    impact_trend: "up",
    severity: "success",
    confidence: 0.76,
    sources: JSON.stringify([
      { domain: "The Lancet", type: "article" },
      { domain: "EMA", type: "document" },
    ]),
    category: "clinical",
    is_saved: 0,
    created_at: hoursAgo(6),
  },
  // --- 5 additional signals ---
  {
    id: "6",
    title: "FDA issues complete response letter for label expansion",
    summary:
      "CRL requests additional safety data from two ongoing Phase IIIb studies. Resubmission window estimated 12-18 months. Competitor benefit likely.",
    impact_metric: "Share",
    impact_delta: "-4-7pts",
    impact_value: "$160-220M risk",
    impact_trend: "down",
    severity: "danger",
    confidence: 0.91,
    sources: JSON.stringify([
      { domain: "FDA.gov", type: "document" },
      { domain: "BioPharma Dive", type: "article" },
    ]),
    category: "regulatory",
    is_saved: 0,
    created_at: daysAgo(2),
  },
  {
    id: "7",
    title: "UnitedHealthcare updates formulary tier placement",
    summary:
      "Q1 2026 formulary moves product from Tier 2 to Tier 3 for commercial plans. Estimated 12M covered lives affected. Patient copay increases ~$45/month.",
    impact_metric: "Access",
    impact_delta: "-6-9pts",
    impact_value: "$70-110M risk",
    impact_trend: "down",
    severity: "warn",
    confidence: 0.79,
    sources: JSON.stringify([
      { domain: "UHC formulary portal", type: "document" },
      { domain: "Managed Care", type: "article" },
    ]),
    category: "payer",
    is_saved: 0,
    created_at: daysAgo(3),
  },
  {
    id: "8",
    title: "New biomarker test achieves CE mark, expands eligible population",
    summary:
      "Companion diagnostic receives CE mark covering 3 additional biomarker subtypes. European eligible population grows by estimated 35K patients annually.",
    impact_metric: "Share",
    impact_delta: "+5-8pts",
    impact_value: "$110-160M upside",
    impact_trend: "up",
    severity: "success",
    confidence: 0.84,
    sources: JSON.stringify([
      { domain: "EMA", type: "document" },
      { domain: "NEJM", type: "article" },
    ]),
    category: "clinical",
    is_saved: 0,
    created_at: daysAgo(4),
  },
  {
    id: "9",
    title: "Generic manufacturer files Paragraph IV certification",
    summary:
      "Teva files ANDA with Para IV cert challenging composition-of-matter patent. Litigation stay triggers 30-month clock. Generic entry risk from Q3 2027.",
    impact_metric: "Share",
    impact_delta: "-15-25pts",
    impact_value: "$380-520M risk",
    impact_trend: "down",
    severity: "danger",
    confidence: 0.95,
    sources: JSON.stringify([
      { domain: "USPTO", type: "document" },
      { domain: "Evaluate Pharma", type: "article" },
    ]),
    category: "market",
    is_saved: 0,
    created_at: daysAgo(5),
  },
  {
    id: "10",
    title: "Patient advocacy coalition endorses first-line use",
    summary:
      "Coalition of 12 patient advocacy groups publishes joint position paper supporting 1L use in treatment-naive patients. Expected to influence guideline update.",
    impact_metric: "Access",
    impact_delta: "+3-5pts",
    impact_value: "$55-85M upside",
    impact_trend: "up",
    severity: "success",
    confidence: 0.62,
    sources: JSON.stringify([
      { domain: "Patient Advocate Foundation", type: "document" },
      { domain: "OncLive", type: "article" },
      { domain: "Twitter/X", type: "social" },
    ]),
    category: "market",
    is_saved: 0,
    created_at: daysAgo(7),
  },
];

export function seedDatabase() {
  const count = (db.prepare("SELECT COUNT(*) as count FROM signals").get() as { count: number })
    .count;

  if (count === 0) {
    const insert = db.prepare(`
      INSERT INTO signals (id, title, summary, impact_metric, impact_delta, impact_value,
        impact_trend, severity, confidence, sources, category, is_saved, created_at)
      VALUES (@id, @title, @summary, @impact_metric, @impact_delta, @impact_value,
        @impact_trend, @severity, @confidence, @sources, @category, @is_saved, @created_at)
    `);

    const insertMany = db.transaction((signals: typeof seedSignals) => {
      for (const signal of signals) {
        insert.run(signal);
      }
    });

    insertMany(seedSignals);
    console.log(`[seed] Seeded ${seedSignals.length} signals`);
  } else {
    console.log(`[seed] Database already has ${count} signals, skipping signal seed`);
  }
}

function seedDossier() {
  const count = (db.prepare("SELECT COUNT(*) as count FROM dossiers").get() as { count: number }).count;
  if (count > 0) {
    console.log(`[seed] Dossiers already seeded (${count} rows), skipping`);
    return;
  }

  const id = "demo-dossier-1";
  const ts = new Date().toISOString();
  db.prepare(
    `INSERT INTO dossiers (id, name, description, created_at, updated_at) VALUES (?, ?, ?, ?, ?)`
  ).run(id, "Competitor Watch Q1 2026", "Tracks key competitor clinical and regulatory signals for Q1 2026 planning.", ts, ts);

  for (const signalId of ["1", "2"]) {
    db.prepare(
      `INSERT OR IGNORE INTO dossier_signals (dossier_id, signal_id, notes, added_at) VALUES (?, ?, ?, ?)`
    ).run(id, signalId, "", ts);
  }

  console.log("[seed] Created demo dossier with 2 signals");
}

function seedAlertRule() {
  const count = (db.prepare("SELECT COUNT(*) as count FROM alert_rules").get() as { count: number }).count;
  if (count > 0) {
    console.log(`[seed] Alert rules already seeded (${count} rows), skipping`);
    return;
  }

  const ts = new Date().toISOString();
  db.prepare(
    `INSERT INTO alert_rules (id, name, keywords, severities, categories, last_evaluated, created_at)
     VALUES (?, ?, ?, ?, ?, NULL, ?)`
  ).run(
    "demo-rule-1",
    "High-Risk Regulatory Signals",
    JSON.stringify(["FDA", "CMS"]),
    JSON.stringify(["danger", "warn"]),
    JSON.stringify([]),
    ts
  );

  console.log("[seed] Created demo alert rule");
}

async function seedFirebaseUser(): Promise<void> {
  const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!serviceAccountPath) {
    console.log("[seed] FIREBASE_SERVICE_ACCOUNT not set — skipping Firebase demo user creation");
    return;
  }

  const fs = await import("fs");
  const path = await import("path");
  const resolvedPath = path.resolve(serviceAccountPath);
  if (!fs.existsSync(resolvedPath)) {
    console.warn(`[seed] Service account file not found at ${resolvedPath} — skipping Firebase user`);
    return;
  }

  const admin = await import("firebase-admin");
  const serviceAccount = JSON.parse(fs.readFileSync(resolvedPath, "utf-8")) as object;

  let seedApp: import("firebase-admin/app").App;
  try {
    seedApp = admin.app("seed");
  } catch {
    seedApp = admin.initializeApp(
      { credential: admin.credential.cert(serviceAccount) },
      "seed"
    );
  }

  const adminAuth = admin.auth(seedApp);

  try {
    const user = await adminAuth.createUser({
      email: "demo@pharma.local",
      password: "Demo1234!",
      displayName: "Demo User",
      emailVerified: true,
    });
    console.log("[seed] Created Firebase demo user:", user.uid);
  } catch (err: unknown) {
    if (err && typeof err === "object" && "code" in err && (err as { code: string }).code === "auth/email-already-exists") {
      const existing = await adminAuth.getUserByEmail("demo@pharma.local");
      console.log("[seed] Firebase demo user already exists:", existing.uid);
    } else {
      throw err;
    }
  }
}

async function main() {
  console.log("[seed] Starting full seed...");
  seedDatabase();
  seedDossier();
  seedAlertRule();
  await seedFirebaseUser();
  console.log("[seed] Done.");
  process.exit(0);
}

if (require.main === module) {
  main().catch((err) => {
    console.error("[seed] Fatal error:", err);
    process.exit(1);
  });
}
