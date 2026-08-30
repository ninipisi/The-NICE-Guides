import { test, expect } from "@playwright/test";

const GUIDE_URL = "/de/guides/demo-guide-alle-ueberleben";

test("checking a guide step updates and persists progress", async ({ page }) => {
  await page.goto(GUIDE_URL);

  const firstStepCheckbox = page.getByRole("checkbox").first();
  await expect(firstStepCheckbox).not.toBeChecked();

  await firstStepCheckbox.check();
  await expect(firstStepCheckbox).toBeChecked();
  await expect(page.getByRole("progressbar")).toHaveAttribute("aria-valuenow", /^(?!0$)\d+$/);

  await page.reload();
  await expect(page.getByRole("checkbox").first()).toBeChecked();
});

test("resetting progress asks for confirmation before clearing", async ({ page }) => {
  await page.goto(GUIDE_URL);
  await page.getByRole("checkbox").first().check();

  await page.getByRole("button", { name: "Fortschritt zurücksetzen" }).click();
  const dialog = page.getByRole("dialog", { name: "Fortschritt wirklich zurücksetzen?" });
  await expect(dialog).toBeVisible();

  await dialog.getByRole("button", { name: "Ja, zurücksetzen" }).click();
  await expect(page.getByRole("checkbox").first()).not.toBeChecked();
});

test("a spoiler step stays hidden until explicitly revealed", async ({ page }) => {
  await page.goto(GUIDE_URL);
  const revealButton = page.getByRole("button", { name: "Spoiler anzeigen" }).first();
  await expect(revealButton).toBeVisible();

  await revealButton.click();
  await expect(
    page.getByRole("button", { name: "Spoiler wieder verbergen" }).first(),
  ).toBeVisible();
});
