import { Router, Response } from "express";
import { db } from "../db/database";
import { requireAuth, AuthRequest } from "../middleware/auth";
import type { Signal } from "../types/signal";

const router = Router();

// All routes require auth
router.use(requireAuth);

// GET /api/signals
// Query params: severity (csv), metric (csv), category (csv), sort (time|confidence), page, pageSize
router.get("/", (req: AuthRequest, res: Response) => {
  const {
    severity,
    metric,
    category,
    sort = "time",
    page = "1",
    pageSize = "20",
  } = req.query as Record<string, string>;

  const conditions: string[] = [];
  const params: unknown[] = [];

  if (severity) {
    const severities = severity.split(",").map((s) => s.trim());
    conditions.push(`severity IN (${severities.map(() => "?").join(",")})`);
    params.push(...severities);
  }

  if (metric) {
    const metrics = metric.split(",").map((m) => m.trim());
    conditions.push(`impact_metric IN (${metrics.map(() => "?").join(",")})`);
    params.push(...metrics);
  }

  if (category) {
    const categories = category.split(",").map((c) => c.trim());
    conditions.push(`category IN (${categories.map(() => "?").join(",")})`);
    params.push(...categories);
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const orderBy =
    sort === "confidence"
      ? "ORDER BY confidence DESC"
      : "ORDER BY created_at DESC";

  const pageNum = Math.max(1, parseInt(page));
  const pageSizeNum = Math.min(100, Math.max(1, parseInt(pageSize)));
  const offset = (pageNum - 1) * pageSizeNum;

  const total = (
    db.prepare(`SELECT COUNT(*) as count FROM signals ${where}`).get(...params) as {
      count: number;
    }
  ).count;

  const signals = db
    .prepare(
      `SELECT * FROM signals ${where} ${orderBy} LIMIT ? OFFSET ?`,
    )
    .all(...params, pageSizeNum, offset) as Signal[];

  res.json({
    data: signals,
    total,
    page: pageNum,
    pageSize: pageSizeNum,
  });
});

// GET /api/signals/search
router.get("/search", (req: AuthRequest, res: Response) => {
  const { q = "" } = req.query as { q: string };
  const pattern = `%${q}%`;

  const signals = db
    .prepare(
      `SELECT * FROM signals WHERE title LIKE ? OR summary LIKE ? ORDER BY created_at DESC LIMIT 20`,
    )
    .all(pattern, pattern) as Signal[];

  res.json({ data: signals, total: signals.length, page: 1, pageSize: 20 });
});

// GET /api/signals/:id
router.get("/:id", (req: AuthRequest, res: Response) => {
  const signal = db
    .prepare("SELECT * FROM signals WHERE id = ?")
    .get(req.params.id) as Signal | undefined;

  if (!signal) {
    res.status(404).json({ error: { code: "not_found", message: "Signal not found" } });
    return;
  }

  res.json({ data: signal });
});

// PATCH /api/signals/:id/save
router.patch("/:id/save", (req: AuthRequest, res: Response) => {
  const { saved } = req.body as { saved: boolean };
  const isSaved = saved ? 1 : 0;

  const result = db
    .prepare("UPDATE signals SET is_saved = ? WHERE id = ?")
    .run(isSaved, req.params.id);

  if (result.changes === 0) {
    res.status(404).json({ error: { code: "not_found", message: "Signal not found" } });
    return;
  }

  const signal = db
    .prepare("SELECT * FROM signals WHERE id = ?")
    .get(req.params.id) as Signal;

  res.json({ data: signal });
});

export default router;
