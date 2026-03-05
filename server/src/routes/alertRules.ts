import { Router, Response } from "express";
import { db } from "../db/database";
import { requireAuth, AuthRequest } from "../middleware/auth";
import type { AlertRuleRow } from "../types/alert";
import { evaluateRule } from "../services/alertEvaluator";

const router = Router();
router.use(requireAuth);

// GET /api/alert-rules
router.get("/", (_req: AuthRequest, res: Response) => {
  const rows = db
    .prepare("SELECT * FROM alert_rules ORDER BY created_at DESC")
    .all() as AlertRuleRow[];
  res.json({ data: rows, total: rows.length });
});

// POST /api/alert-rules
router.post("/", (req: AuthRequest, res: Response) => {
  const {
    name,
    keywords = [],
    severities = [],
    categories = [],
  } = req.body as {
    name: string;
    keywords?: string[];
    severities?: string[];
    categories?: string[];
  };

  if (!name?.trim()) {
    res.status(400).json({ error: { code: "validation", message: "name is required" } });
    return;
  }

  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  db.prepare(
    `INSERT INTO alert_rules (id, name, keywords, severities, categories, last_evaluated, created_at)
     VALUES (?, ?, ?, ?, ?, NULL, ?)`
  ).run(id, name.trim(), JSON.stringify(keywords), JSON.stringify(severities), JSON.stringify(categories), now);

  const rule = db.prepare("SELECT * FROM alert_rules WHERE id = ?").get(id) as AlertRuleRow;

  // Evaluate immediately against all existing signals (since=null means full scan)
  const alertsCreated = evaluateRule(rule, null);

  res.status(201).json({ data: rule, alertsCreated });
});

// DELETE /api/alert-rules/:id
router.delete("/:id", (req: AuthRequest, res: Response) => {
  const result = db.prepare("DELETE FROM alert_rules WHERE id = ?").run(req.params.id);
  if (result.changes === 0) {
    res.status(404).json({ error: { code: "not_found", message: "Alert rule not found" } });
    return;
  }
  res.status(204).send();
});

export default router;
