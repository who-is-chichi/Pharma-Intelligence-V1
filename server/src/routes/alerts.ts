import { Router, Response } from "express";
import { db } from "../db/database";
import { requireAuth, AuthRequest } from "../middleware/auth";
import type { AlertRow } from "../types/alert";

const router = Router();
router.use(requireAuth);

// GET /api/alerts?status=csv&severity=csv
router.get("/", (req: AuthRequest, res: Response) => {
  const { status, severity } = req.query as Record<string, string>;

  const conditions: string[] = [];
  const params: unknown[] = [];

  if (status) {
    const statuses = status.split(",").map((s) => s.trim()).filter(Boolean);
    if (statuses.length > 0) {
      conditions.push(`status IN (${statuses.map(() => "?").join(",")})`);
      params.push(...statuses);
    }
  }

  if (severity) {
    const severities = severity.split(",").map((s) => s.trim()).filter(Boolean);
    if (severities.length > 0) {
      conditions.push(`signal_severity IN (${severities.map(() => "?").join(",")})`);
      params.push(...severities);
    }
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
  const rows = db
    .prepare(`SELECT * FROM alerts ${where} ORDER BY created_at DESC`)
    .all(...params) as AlertRow[];

  res.json({ data: rows, total: rows.length });
});

// PATCH /api/alerts/:id/status
router.patch("/:id/status", (req: AuthRequest, res: Response) => {
  const { status } = req.body as { status: string };
  const allowed = ["unread", "read", "dismissed"];

  if (!allowed.includes(status)) {
    res.status(400).json({
      error: { code: "validation", message: `status must be one of: ${allowed.join(", ")}` },
    });
    return;
  }

  const result = db
    .prepare("UPDATE alerts SET status = ? WHERE id = ?")
    .run(status, req.params.id);

  if (result.changes === 0) {
    res.status(404).json({ error: { code: "not_found", message: "Alert not found" } });
    return;
  }

  const alert = db.prepare("SELECT * FROM alerts WHERE id = ?").get(req.params.id) as AlertRow;
  res.json({ data: alert });
});

// DELETE /api/alerts/:id
router.delete("/:id", (req: AuthRequest, res: Response) => {
  const result = db.prepare("DELETE FROM alerts WHERE id = ?").run(req.params.id);
  if (result.changes === 0) {
    res.status(404).json({ error: { code: "not_found", message: "Alert not found" } });
    return;
  }
  res.status(204).send();
});

export default router;
