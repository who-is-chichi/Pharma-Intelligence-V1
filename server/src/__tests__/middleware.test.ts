import { describe, it, expect } from "vitest";
import request from "supertest";
import express from "express";
import { requireAuth } from "../middleware/auth";

// Test real requireAuth without any mocks
const app = express();
app.use(express.json());
app.get("/test", requireAuth, (_req, res) => res.json({ ok: true }));

describe("requireAuth middleware", () => {
  it("returns 401 with no Authorization header", async () => {
    const res = await request(app).get("/test");
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe("auth/unauthorized");
  });

  it("returns 401 with invalid token", async () => {
    const res = await request(app)
      .get("/test")
      .set("Authorization", "Bearer invalid-token");
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe("auth/invalid-token");
  });
});
