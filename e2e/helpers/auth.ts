import type { Page } from "@playwright/test";

export async function loginAsDemoUser(page: Page) {
  await page.goto("/login");
  await page.fill('[type="email"]', "demo@pharma.local");
  await page.fill('[type="password"]', "Demo1234!");
  await page.click('button[type="submit"]');
  await page.waitForURL("**/app/**");
}
