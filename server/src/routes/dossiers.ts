import { Router, Response } from "express";
import { db } from "../db/database";
import { requireAuth, AuthRequest } from "../middleware/auth";
import type { Dossier, DossierRow, DossierSignalRow } from "../types/dossier";
import type { Signal } from "../types/signal";

const router = Router();

router.use(requireAuth);

// GET /api/dossiers
router.get("/", (_req: AuthRequest, res: Response) => {
  const rows = db
    .prepare(
      `SELECT d.*, COUNT(ds.signal_id) as signal_count
       FROM dossiers d
       LEFT JOIN dossier_signals ds ON ds.dossier_id = d.id
       GROUP BY d.id
       ORDER BY d.updated_at DESC`,
    )
    .all() as DossierRow[];

  res.json({ data: rows, total: rows.length });
});

// POST /api/dossiers
router.post("/", (req: AuthRequest, res: Response) => {
  const { name, description = "" } = req.body as { name: string; description?: string };

  if (!name?.trim()) {
    res.status(400).json({ error: { code: "validation", message: "name is required" } });
    return;
  }

  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  db.prepare(
    `INSERT INTO dossiers (id, name, description, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?)`,
  ).run(id, name.trim(), description.trim(), now, now);

  const dossier = db
    .prepare("SELECT *, 0 as signal_count FROM dossiers WHERE id = ?")
    .get(id) as DossierRow;

  res.status(201).json({ data: dossier });
});

// GET /api/dossiers/:id
router.get("/:id", (req: AuthRequest, res: Response) => {
  const dossier = db
    .prepare("SELECT * FROM dossiers WHERE id = ?")
    .get(req.params.id) as Dossier | undefined;

  if (!dossier) {
    res.status(404).json({ error: { code: "not_found", message: "Dossier not found" } });
    return;
  }

  type JoinedRow = DossierSignalRow & Signal;

  const signals = db
    .prepare(
      `SELECT ds.dossier_id, ds.signal_id, ds.notes, ds.added_at, s.*
       FROM dossier_signals ds
       JOIN signals s ON s.id = ds.signal_id
       WHERE ds.dossier_id = ?
       ORDER BY ds.added_at DESC`,
    )
    .all(req.params.id) as JoinedRow[];

  res.json({ data: { ...dossier, signals } });
});

// PATCH /api/dossiers/:id
router.patch("/:id", (req: AuthRequest, res: Response) => {
  const existing = db
    .prepare("SELECT * FROM dossiers WHERE id = ?")
    .get(req.params.id) as Dossier | undefined;

  if (!existing) {
    res.status(404).json({ error: { code: "not_found", message: "Dossier not found" } });
    return;
  }

  const { name, description } = req.body as { name?: string; description?: string };
  const newName = name?.trim() ?? existing.name;
  const newDesc = description?.trim() ?? existing.description;
  const now = new Date().toISOString();

  db.prepare(
    "UPDATE dossiers SET name = ?, description = ?, updated_at = ? WHERE id = ?",
  ).run(newName, newDesc, now, req.params.id);

  const dossier = db
    .prepare(
      `SELECT d.*, COUNT(ds.signal_id) as signal_count
       FROM dossiers d
       LEFT JOIN dossier_signals ds ON ds.dossier_id = d.id
       WHERE d.id = ?
       GROUP BY d.id`,
    )
    .get(req.params.id) as DossierRow;

  res.json({ data: dossier });
});

// DELETE /api/dossiers/:id
router.delete("/:id", (req: AuthRequest, res: Response) => {
  const result = db.prepare("DELETE FROM dossiers WHERE id = ?").run(req.params.id);

  if (result.changes === 0) {
    res.status(404).json({ error: { code: "not_found", message: "Dossier not found" } });
    return;
  }

  res.status(204).send();
});

// POST /api/dossiers/:id/signals
router.post("/:id/signals", (req: AuthRequest, res: Response) => {
  const dossier = db
    .prepare("SELECT id FROM dossiers WHERE id = ?")
    .get(req.params.id) as { id: string } | undefined;

  if (!dossier) {
    res.status(404).json({ error: { code: "not_found", message: "Dossier not found" } });
    return;
  }

  const { signalId, notes = "" } = req.body as { signalId: string; notes?: string };

  if (!signalId) {
    res.status(400).json({ error: { code: "validation", message: "signalId is required" } });
    return;
  }

  const signal = db.prepare("SELECT id FROM signals WHERE id = ?").get(signalId) as { id: string } | undefined;
  if (!signal) {
    res.status(404).json({ error: { code: "not_found", message: "Signal not found" } });
    return;
  }

  const now = new Date().toISOString();

  // INSERT OR IGNORE handles duplicate adds gracefully
  db.prepare(
    `INSERT OR IGNORE INTO dossier_signals (dossier_id, signal_id, notes, added_at)
     VALUES (?, ?, ?, ?)`,
  ).run(req.params.id, signalId, notes.trim(), now);

  // Update dossier updated_at
  db.prepare("UPDATE dossiers SET updated_at = ? WHERE id = ?").run(now, req.params.id);

  const entry = db
    .prepare(
      `SELECT ds.*, s.* FROM dossier_signals ds
       JOIN signals s ON s.id = ds.signal_id
       WHERE ds.dossier_id = ? AND ds.signal_id = ?`,
    )
    .get(req.params.id, signalId);

  res.status(201).json({ data: entry });
});

// DELETE /api/dossiers/:id/signals/:signalId
router.delete("/:id/signals/:signalId", (req: AuthRequest, res: Response) => {
  const result = db
    .prepare("DELETE FROM dossier_signals WHERE dossier_id = ? AND signal_id = ?")
    .run(req.params.id, req.params.signalId);

  if (result.changes === 0) {
    res.status(404).json({ error: { code: "not_found", message: "Signal not in dossier" } });
    return;
  }

  const now = new Date().toISOString();
  db.prepare("UPDATE dossiers SET updated_at = ? WHERE id = ?").run(now, req.params.id);

  res.status(204).send();
});

// PATCH /api/dossiers/:id/signals/:signalId
router.patch("/:id/signals/:signalId", (req: AuthRequest, res: Response) => {
  const { notes } = req.body as { notes: string };

  const result = db
    .prepare(
      "UPDATE dossier_signals SET notes = ? WHERE dossier_id = ? AND signal_id = ?",
    )
    .run(notes ?? "", req.params.id, req.params.signalId);

  if (result.changes === 0) {
    res.status(404).json({ error: { code: "not_found", message: "Signal not in dossier" } });
    return;
  }

  const entry = db
    .prepare(
      `SELECT ds.*, s.* FROM dossier_signals ds
       JOIN signals s ON s.id = ds.signal_id
       WHERE ds.dossier_id = ? AND ds.signal_id = ?`,
    )
    .get(req.params.id, req.params.signalId);

  res.json({ data: entry });
});

export default router;
