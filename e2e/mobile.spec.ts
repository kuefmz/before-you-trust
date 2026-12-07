import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 } });

test("homepage is usable on a phone-sized viewport", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", {
    name: "Check the company behind the website.",
  })).toBeVisible();
  await expect(page.locator(".mobile-nav__support")).toContainText("Buy me a coffee");

  const menuButton = page.getByRole("button", { name: "Open navigation menu" });
  await menuButton.click();

  const navigation = page.getByRole("navigation", { name: "Mobile primary navigation" });
  await expect(navigation.getByRole("link", { name: "How it works" })).toBeVisible();
  await expect(navigation.getByRole("link", { name: "Blog" })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(menuButton).toBeVisible();

  await page.getByRole("link", { name: "Check a company →" }).click();
  await expect(page.getByLabel("Company or shop name *")).toBeVisible();
  await expect(page.getByLabel(/Website URL/)).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);

  await page.screenshot({ path: "homepage-mobile.png", fullPage: true });
  await page.getByRole("link", { name: "Check a person instead" }).click();
  await expect(page.getByLabel("Full name *")).toBeVisible();
  await expect(page.getByLabel("Known website or profile URL")).toBeVisible();
  await expect(page.getByLabel("Photo of the person")).toBeVisible();
});
