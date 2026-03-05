import { describe, it, expect, vi, beforeAll } from "vitest";
import request from "supertest";
import express from "express";
import { db } from "../db/database";

vi.mock("../middleware/auth", () => ({
  requireAuth: (req: any, _res: any, next: any) => {
    req.user = { uid: "test-user" };
    next();
  },
}));

const { default: dossiersRouter } = await import("../routes/dossiers");

const app = express();
app.use(express.json());
app.use("/api/dossiers", dossiersRouter);

// Seed a signal so dossier_signals FK is satisfied
beforeAll(() => {
  db.prepare(
    `INSERT OR IGNORE INTO signals (id, title, summary, impact_metric, impact_delta, impact_value,
     impact_trend, severity, confidence, sources, category, is_saved, created_at)
     VALUES ('ds1', 'Dossier Test Signal', 'Test summary', 'Share', '+1pt', '$1M', 'up', 'success', 0.8, '[]', 'market', 0, datetime('now'))`
  ).run();
});

describe("POST /api/dossiers", () => {
  it("creates a dossier and returns 201", async () => {
    const res = await request(app)
      .post("/api/dossiers")
      .send({ name: "Test Dossier", description: "A test dossier" });
    expect(res.status).toBe(201);
    expect(res.body.data.name).toBe("Test Dossier");
    expect(res.body.data).toHaveProperty("id");
  });

  it("returns 400 when name is missing", async () => {
    const res = await request(app).post("/api/dossiers").send({});
    expect(res.status).toBe(400);
  });
});

describe("Dossier signal management", () => {
  let dossierId: string;

  beforeAll(async () => {
    const res = await request(app)
      .post("/api/dossiers")
      .send({ name: "Signal Test Dossier" });
    dossierId = res.body.data.id;
  });

  it("POST /:id/signals adds a signal (201)", async () => {
    const res = await request(app)
      .post(`/api/dossiers/${dossierId}/signals`)
      .send({ signalId: "ds1" });
    expect(res.status).toBe(201);
  });

  it("GET /:id returns dossier with signals", async () => {
    const res = await request(app).get(`/api/dossiers/${dossierId}`);
    expect(res.status).toBe(200);
    expect(res.body.data.signals.length).toBe(1);
  });

  it("DELETE /:id/signals/:signalId removes signal (204)", async () => {
    const res = await request(app).delete(`/api/dossiers/${dossierId}/signals/ds1`);
    expect(res.status).toBe(204);
  });

  it("GET /:id after removal shows 0 signals", async () => {
    const res = await request(app).get(`/api/dossiers/${dossierId}`);
    expect(res.status).toBe(200);
    expect(res.body.data.signals.length).toBe(0);
  });
});
