import { test, expect } from "@playwright/test";
import { loginAsDemoUser } from "./helpers/auth";

test("user can create an alert rule and see a toast", async ({ page }) => {
  await loginAsDemoUser(page);
  await page.goto("/app/alerts");

  // Navigate to rules tab
  await page.getByRole("tab", { name: /rules/i }).click();

  // Open create rule dialog
  await page.getByRole("button", { name: /new rule|create rule/i }).click();

  // Fill in name
  const nameInput = page.getByPlaceholder(/rule name|name/i).first();
  await nameInput.fill(`E2E Alert Rule ${Date.now()}`);

  // Submit
  await page.getByRole("button", { name: /create|save/i }).last().click();

  // Expect a toast notification or the rule to appear
  const toast = page.locator("[data-sonner-toast]").first();
  const ruleEntry = page.getByText(/E2E Alert Rule/);
  await expect(toast.or(ruleEntry)).toBeVisible({ timeout: 5000 });
});
