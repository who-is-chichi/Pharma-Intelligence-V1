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

const { default: alertRulesRouter } = await import("../routes/alertRules");
const { default: alertsRouter } = await import("../routes/alerts");

const app = express();
app.use(express.json());
app.use("/api/alert-rules", alertRulesRouter);
app.use("/api/alerts", alertsRouter);

beforeAll(() => {
  db.prepare(
    `INSERT OR IGNORE INTO signals (id, title, summary, impact_metric, impact_delta, impact_value,
     impact_trend, severity, confidence, sources, category, is_saved, created_at)
     VALUES ('fda1', 'FDA issues complete response letter', 'Test summary', 'Share', '-5pts', '$100M', 'down', 'danger', 0.9, '[]', 'regulatory', 0, datetime('now'))`
  ).run();
});

describe("POST /api/alert-rules", () => {
  let ruleId: string;

  it("creates a rule and evaluates immediately (201, alertsCreated >= 1)", async () => {
    const res = await request(app)
      .post("/api/alert-rules")
      .send({ name: "FDA Watch", keywords: ["FDA"], severities: [], categories: [] });
    expect(res.status).toBe(201);
    expect(res.body.data.name).toBe("FDA Watch");
    expect(res.body.alertsCreated).toBeGreaterThanOrEqual(1);
    ruleId = res.body.data.id;
  });

  it("GET /api/alerts returns the generated alert", async () => {
    const res = await request(app).get("/api/alerts");
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThanOrEqual(1);
  });

  it("DELETE /api/alert-rules/:id removes rule (204)", async () => {
    const res = await request(app).delete(`/api/alert-rules/${ruleId}`);
    expect(res.status).toBe(204);
  });

  it("returns 400 when name is missing", async () => {
    const res = await request(app).post("/api/alert-rules").send({});
    expect(res.status).toBe(400);
  });
});
