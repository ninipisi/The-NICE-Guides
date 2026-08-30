import { test, expect } from "@playwright/test";

test("home page redirects to the default locale and shows the hero", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/de$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("main navigation reaches the games list and a game detail page", async ({ page }) => {
  await page.goto("/de");
  await page.getByRole("link", { name: "Spiele", exact: true }).first().click();
  await expect(page).toHaveURL(/\/de\/games$/);

  await page.getByRole("link", { name: "Until Dawn" }).first().click();
  await expect(page).toHaveURL(/\/de\/games\/until-dawn$/);
  await expect(page.getByRole("heading", { name: "Until Dawn" })).toBeVisible();
});

test("language switcher changes UI language while staying on the same page", async ({ page }) => {
  await page.goto("/de/games");
  await expect(page.getByRole("heading", { name: "Alle Spiele" })).toBeVisible();

  await page.getByRole("button", { name: "en" }).click();
  await expect(page).toHaveURL(/\/en\/games$/);
  await expect(page.getByRole("heading", { name: "All games" })).toBeVisible();
});

test("skip link moves focus to the main content landmark", async ({ page }) => {
  await page.goto("/de");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Zum Inhalt springen" })).toBeFocused();
});
