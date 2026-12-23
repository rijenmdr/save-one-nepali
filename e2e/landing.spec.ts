import { test, expect } from "@playwright/test";

test("renders the English landing page", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByRole("heading", { name: "Save One: Nepali Music" })).toBeVisible();
  await expect(page.getByRole("link", { name: "नेपाली" })).toBeVisible();
});
