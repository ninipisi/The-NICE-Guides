import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  // The guestbook list and the submit endpoint talk to Supabase, which
  // isn't configured for this test run - stub both so the UI flow can be
  // exercised independently of a live database.
  await page.route("**/api/guestbook*", async (route) => {
    if (route.request().method() === "GET") {
      await route.fulfill({ json: { entries: [], total: 0 } });
    } else {
      await route.fulfill({ status: 201, json: { ok: true } });
    }
  });
  await page.goto("/de/guestbook");
});

test("submitting an empty form shows an accessible error summary", async ({ page }) => {
  await page.getByRole("button", { name: "Beitrag absenden" }).click();
  await expect(page.getByRole("alert").first()).toContainText("Bitte gib einen Anzeigenamen ein.");
});

test("a valid submission shows the success confirmation", async ({ page }) => {
  await page.getByLabel("Anzeigename").fill("Test-Gast");

  await page.getByRole("textbox", { name: "Nachricht" }).click();
  await page.keyboard.type("Danke für die tollen Guides!");

  await page.getByLabel(/Gästebuchregeln.*Datenschutzhinweis/).check();

  await page.getByRole("button", { name: "Beitrag absenden" }).click();

  await expect(page.getByText("Danke für deinen Beitrag!")).toBeVisible();
});
