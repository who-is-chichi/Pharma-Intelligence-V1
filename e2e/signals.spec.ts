import { test, expect } from "@playwright/test";
import { loginAsDemoUser } from "./helpers/auth";

test("signals feed loads and displays cards", async ({ page }) => {
  await loginAsDemoUser(page);
  await page.goto("/app/signals");
  // Wait for at least one signal card to appear
  await expect(page.locator("[data-testid='signal-card']").first()).toBeVisible({ timeout: 10000 });
});

test("clicking a signal card opens the detail drawer", async ({ page }) => {
  await loginAsDemoUser(page);
  await page.goto("/app/signals");
  const firstCard = page.locator("[data-testid='signal-card']").first();
  await firstCard.waitFor({ timeout: 10000 });
  await firstCard.click();
  // Drawer should open — look for a role=dialog or drawer container
  await expect(page.getByRole("dialog")).toBeVisible({ timeout: 5000 });
});
