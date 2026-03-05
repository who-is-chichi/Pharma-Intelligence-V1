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

const { default: signalsRouter } = await import("../routes/signals");

const app = express();
app.use(express.json());
app.use("/api/signals", signalsRouter);

describe("GET /api/signals", () => {
  it("returns 200 with empty data when no signals exist", async () => {
    const res = await request(app).get("/api/signals");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body).toHaveProperty("total");
  });

  it("returns signals after seeding", async () => {
    db.prepare(
      `INSERT OR IGNORE INTO signals (id, title, summary, impact_metric, impact_delta, impact_value,
       impact_trend, severity, confidence, sources, category, is_saved, created_at)
       VALUES ('s1', 'Test Signal', 'Test summary', 'Share', '+1pt', '$1M', 'up', 'success', 0.8, '[]', 'market', 0, datetime('now'))`
    ).run();

    const res = await request(app).get("/api/signals");
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThan(0);
    expect(res.body.data[0]).toHaveProperty("title");
  });

  it("filters by severity", async () => {
    const res = await request(app).get("/api/signals?severity=danger");
    expect(res.status).toBe(200);
    expect(res.body.data.every((s: any) => s.severity === "danger")).toBe(true);
  });
});
