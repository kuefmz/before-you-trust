import { expect, test } from "@playwright/test";

test("robots, sitemap and llms discovery files are populated", async ({
  request,
}) => {
  const robotsResponse = await request.get("/robots.txt");
  expect(robotsResponse.ok()).toBe(true);
  const robots = await robotsResponse.text();
  expect(robots).toContain("User-Agent:");
  expect(robots).toContain("https://beforeyoutrust.org/sitemap.xml");

  const sitemapResponse = await request.get("/sitemap.xml");
  expect(sitemapResponse.ok()).toBe(true);
  const sitemap = await sitemapResponse.text();
  expect(sitemap).toContain("<urlset");
  expect(sitemap).toContain("https://beforeyoutrust.org/");
  expect(sitemap).toContain("https://beforeyoutrust.org/how-it-works");

  for (const path of [
    "/check-person",
    "/blog",
    "/blog/check-if-an-online-store-is-legitimate",
    "/blog/background-check-a-supplier-before-paying-a-deposit",
  ]) {
    expect(sitemap).toContain(`<loc>https://beforeyoutrust.org${path}</loc>`);
  }
  expect(sitemap).not.toContain("/check-company");

  const llmsResponse = await request.get("/llms.txt");
  expect(llmsResponse.ok()).toBe(true);
  const llms = await llmsResponse.text();
  expect(llms).toContain("# Before You Trust");
  expect(llms).toContain("https://beforeyoutrust.org/sitemap.xml");
  expect(llms.length).toBeGreaterThan(500);
});

test("the previous company URL redirects and blog guides link back to the form", async ({
  page,
  request,
}) => {
  const oldCompanyPage = await request.get("/check-company", { maxRedirects: 0 });
  expect(oldCompanyPage.status()).toBe(308);
  expect(oldCompanyPage.headers().location).toBe("/");

  await page.goto("/blog");
  await page.getByRole("link", { name: "How to check if an online store is legitimate" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "How to check if an online store is legitimate",
  );
  await page.getByRole("main").getByRole("link", { name: "Check a company" }).click();
  await expect(page.getByLabel("Company or shop name *")).toBeVisible();
});

test("checks a company from the homepage", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Company or shop name *").fill("Example Shop");
  await page.getByLabel(/Website URL/).fill("https://example.com");
  await page.getByRole("button", { name: "Check this company →" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText("responsible and lawful use");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Check this company →" }).click();
  await expect(page.getByRole("link", { name: /Open original source/ }).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "Example Shop" })).toBeVisible();
});
