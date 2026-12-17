import { test, expect } from "@playwright/test";

test("browse categories and compare a call and put at expiration", async ({
  page,
}, testInfo) => {
  await page.goto("/#learn");
  const categories = page.getByRole("navigation", {
    name: "Lesson categories",
  });
  const options = categories.getByRole("link", { name: "Options" });
  const guide = page.getByRole("link", { name: "Read Options Basics" });
  await expect(guide).toBeVisible();
  await page.screenshot({
    path: testInfo.outputPath("library.png"),
    fullPage: true,
    scale: "css",
  });
  await options.click();
  await expect(page).toHaveURL(/#learn\/category\/options$/);
  await page.reload();
  await expect(options).toHaveAttribute("aria-current", "page");
  await expect(
    page.getByRole("link", { name: "Open Order Book Lab" }),
  ).toHaveCount(0);
  await guide.click();
  await expect(
    page.getByRole("heading", { name: "Options Basics", level: 1 }),
  ).toBeVisible();
  await page.screenshot({
    path: testInfo.outputPath("lesson.png"),
    scale: "css",
  });
  await page.getByRole("link", { name: "Profit at expiration" }).click();
  await expect(page).toHaveURL(/#learn\/options\/payoff$/);
  const slider = page.getByRole("slider", {
    name: "Stock price at expiration",
  });
  await expect(slider).toHaveAttribute("aria-valuenow", "51");
  await expect(page.getByText("Loss of $100", { exact: true })).toBeVisible();
  await slider.press("ArrowRight");
  await expect(page.getByText("Break-even", { exact: true })).toBeVisible();
  await slider.press("End");
  await expect(page.getByText("Profit of $800", { exact: true })).toBeVisible();
  await page.getByRole("tab", { name: "Put" }).click();
  await expect(page.getByText("Loss of $200", { exact: true })).toBeVisible();
  await slider.press("Home");
  await expect(page.getByText("Profit of $800", { exact: true })).toBeVisible();
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const figure = page.locator("figure");
  await figure.evaluate((element) =>
    element.scrollIntoView({ block: "start" }),
  );
  const header = await page.locator("#page-content > header").boundingBox();
  expect(
    (await page.getByRole("tab", { name: "Put" }).boundingBox()).y,
  ).toBeGreaterThan(header.height);
  await figure.screenshot({
    path: testInfo.outputPath("payoff.png"),
    scale: "css",
  });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.getByRole("button", { name: "Reveal explanation" }).click();
  await expect(page.getByText(/The put breaks even at/)).toBeVisible();
  await page
    .getByRole("navigation", { name: "Breadcrumb" })
    .getByRole("link", { name: "Options" })
    .click();
  await expect(options).toHaveAttribute("aria-current", "page");
  await categories.getByRole("link", { name: "All lessons" }).click();
  await expect(
    page.getByRole("link", { name: "Open Order Book Lab" }),
  ).toBeVisible();
});

test("overview shortcuts and topic filters work at narrow widths", async ({
  page,
}, testInfo) => {
  await page.route(/tradingview\.com/, (route) => route.abort());
  await page.goto("/");
  const shortcuts = page.getByRole("region", { name: "Lessons and tools" });
  await expect(shortcuts).toBeVisible();
  await page.screenshot({
    path: testInfo.outputPath("overview.png"),
    fullPage: true,
    scale: "css",
  });
  await shortcuts.getByRole("link", { name: /Options Basics/ }).click();
  await expect(page).toHaveURL(/#learn\/options$/);
  await page.setViewportSize({ width: 320, height: 740 });
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  for (const section of ["Learn", "Indicators", "Overview"]) {
    await nav.getByRole("link", { name: section, exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    if (section === "Learn") {
      await page.getByRole("link", { name: "Market mechanics" }).click();
      await expect(
        page.getByRole("link", { name: "Open Order Book Lab" }),
      ).toBeVisible();
      await expect(
        page.getByRole("link", { name: "Read Options Basics" }),
      ).toHaveCount(0);
      await page.getByRole("link", { name: "Trading strategies" }).click();
      await expect(
        page.getByRole("link", { name: "Read Darvas Box Strategy" }),
      ).toBeVisible();
    }
    if (section === "Indicators") {
      await page.getByRole("tab", { name: "Overlay", exact: true }).click();
      await expect(page.getByText(/Overlays draw lines/)).toBeVisible();
      await page.screenshot({
        path: testInfo.outputPath("indicators.png"),
        scale: "css",
      });
    }
  }
});
