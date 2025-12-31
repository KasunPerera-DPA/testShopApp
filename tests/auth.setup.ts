/*

import { test as setup, expect } from "@playwright/test";

const authFile = "playwright/.auth/user.json";

setup("authenticate", async ({ page }) => {
  await page.goto("http://localhost:3000");

  // Click your Login button
  await page.getByRole("button", { name: /Log In/i }).click();

  // Wait for Auth0 redirect and fill credentials
  await page.locator('input[name="username"]').fill(process.env.TEST_USER!);
  await page.locator('input[name="password"]').fill(process.env.TEST_PASS!);
  await page.getByRole("button", { name: "Continue", exact: true }).click();

  // Wait until we are redirected back to the app
  await expect(page).toHaveURL(/.*localhost:3000/);

  // Save the logged-in state (cookies/localstorage)
  await page.context().storageState({ path: authFile });
});



*/
