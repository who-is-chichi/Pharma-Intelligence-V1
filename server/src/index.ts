import "dotenv/config";

// Fail fast on missing required env vars
for (const key of ["FIREBASE_PROJECT_ID"]) {
  if (!process.env[key]) {
    console.error(`[startup] Missing required env var: ${key}. Copy server/.env.example to server/.env.`);
    process.exit(1);
  }
}

import express, { type ErrorRequestHandler } from "express";
import cors from "cors";
import signalsRouter from "./routes/signals";
import dossiersRouter from "./routes/dossiers";
import alertsRouter from "./routes/alerts";
import alertRulesRouter from "./routes/alertRules";
import { seedDatabase } from "./db/seed";
import { startAlertCron } from "./jobs/alertCron";

const app = express();
const PORT = process.env.PORT ?? 8000;

// Middleware
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());

// Request logger
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    console.log(`${req.method} ${req.path} ${res.statusCode} ${Date.now() - start}ms`);
  });
  next();
});

// Health check (no auth)
app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Routes
app.use("/api/signals", signalsRouter);
app.use("/api/dossiers", dossiersRouter);
app.use("/api/alerts", alertsRouter);
app.use("/api/alert-rules", alertRulesRouter);

// Global error handler
const globalErrorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error("[unhandledError]", err);
  res.status(500).json({ error: { code: "internal", message: "Internal server error" } });
};
app.use(globalErrorHandler);

// Start
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  seedDatabase();
  startAlertCron();
});
