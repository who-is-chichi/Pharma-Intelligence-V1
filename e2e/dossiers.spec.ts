import { test, expect } from "@playwright/test";
import { loginAsDemoUser } from "./helpers/auth";

test("user can create a dossier and see it in the list", async ({ page }) => {
  await loginAsDemoUser(page);
  await page.goto("/app/dossiers");

  // Open create dialog
  await page.getByRole("button", { name: /new dossier|create dossier/i }).click();

  // Fill in name
  const nameInput = page.getByPlaceholder(/dossier name|name/i).first();
  await nameInput.fill(`E2E Test Dossier ${Date.now()}`);

  // Submit
  await page.getByRole("button", { name: /create|save/i }).last().click();

  // The new dossier should appear in the list
  await expect(page.getByText(/E2E Test Dossier/)).toBeVisible({ timeout: 5000 });
});
