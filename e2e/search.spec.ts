import { expect, test, type Page } from "@playwright/test";

import { goHome } from "./utils";

async function openSearch(page: Page) {
  await goHome(page);
  await page.getByRole("button", { name: "Szukaj skali" }).click();
}

function key(page: Page, name: string) {
  return page
    .getByRole("group", { name: "Klawiatura" })
    .getByRole("button", { name, exact: true });
}

test("lists the scales that contain the picked keys", async ({ page }) => {
  await openSearch(page);

  for (const name of ["C4", "D4", "E4", "F4", "G4", "A4", "B4"]) {
    await key(page, name).click();
  }

  await expect(
    page.getByRole("heading", { name: "Pasujące skale: 7" }),
  ).toBeVisible();
  await expect(key(page, "C5")).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: /^D dorycka/ })).toBeVisible();

  await page.getByRole("button", { name: "Wyczyść" }).click();

  await expect(page.getByText(/^Wybierz klawisze/)).toBeVisible();
});

test("opens a found scale and keeps the picked keys", async ({ page }) => {
  await openSearch(page);
  await key(page, "F♯/G♭4").click();

  await page.getByRole("button", { name: /^G dur/ }).click();

  await expect(
    page.getByRole("heading", { name: "G dur (jońska)" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Szukaj skali" }).click();
  await expect(key(page, "F♯/G♭4")).toHaveAttribute("aria-pressed", "true");
});

test("says when no scale has all the keys", async ({ page }) => {
  await openSearch(page);

  for (const name of ["C4", "C♯/D♭4", "D4", "D♯/E♭4", "E4"]) {
    await key(page, name).click();
  }

  await expect(
    page.getByRole("heading", { name: /^Żadna skala/ }),
  ).toBeVisible();
});
