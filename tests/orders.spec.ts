/*

import { test, expect } from "@playwright/test";

test.describe("Orders Page", () => {
  // Use the saved auth state
  test.use({ storageState: "playwright/.auth/user.json" });

  test("should fetch and display orders from .NET backend", async ({
    page,
  }) => {
    // 1. Go to the orders page
    await page.goto("http://localhost:3000/orders");

    // 2. Look for an order ID that you know exists in your test database
    // This confirms the Next.js -> .NET -> SQL flow is working
    const orderId = page.getByText("1766411164337");
    await expect(orderId).toBeVisible({ timeout: 10000 });

    // 3. Test a UI interaction (e.g., clicking a 'Details' button)
    //await page
    //      .getByRole("button", { name: /details/i })
    //    .first()
    //  .click();

    // 4. Check if the URL changed correctly
    //await expect(page).toHaveURL(/\/orders\/\d+/);
  });
});


*/
