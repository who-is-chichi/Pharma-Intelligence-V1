import { test, expect } from "@playwright/test";
import { loginAsDemoUser } from "./helpers/auth";

test("unauthenticated user is redirected to /login", async ({ page }) => {
  await page.goto("/app/dashboard");
  await expect(page).toHaveURL(/\/login/);
});

test("demo user can log in and reach dashboard", async ({ page }) => {
  await loginAsDemoUser(page);
  await expect(page).toHaveURL(/\/app\/dashboard/);
});

test("logged-in user can log out", async ({ page }) => {
  await loginAsDemoUser(page);
  // Click the user avatar / profile menu to find logout
  const logoutButton = page.getByRole("button", { name: /log out|sign out/i });
  if (await logoutButton.isVisible()) {
    await logoutButton.click();
  } else {
    // Try avatar menu first
    await page.getByRole("button", { name: /profile|avatar|account/i }).first().click();
    await page.getByRole("menuitem", { name: /log out|sign out/i }).click();
  }
  await expect(page).toHaveURL(/\/login/);
});
