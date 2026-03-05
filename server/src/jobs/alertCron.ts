import cron from "node-cron";
import { evaluateAllRules } from "../services/alertEvaluator";

export function startAlertCron(): void {
  // Run at minute 0 of every hour
  cron.schedule("0 * * * *", () => {
    console.log("[alertCron] Running hourly alert evaluation...");
    try {
      evaluateAllRules();
      console.log("[alertCron] Done.");
    } catch (err) {
      console.error("[alertCron] Error during evaluation:", err);
    }
  });
  console.log("[alertCron] Hourly alert evaluation scheduled.");
}
