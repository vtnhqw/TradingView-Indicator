import { test, expect } from "@playwright/test";

test("calculator link opens a live, responsive projection", async ({
  page,
  isMobile,
}, testInfo) => {
  await page.goto("/#learn");
  const calculator = page.getByRole("link", {
    name: "Compound interest calculator",
  });
  await calculator.click();
  await expect(page).toHaveURL(/#calculator$/);
  await expect(calculator).toHaveAttribute("aria-current", "page");
  await expect(page).toHaveTitle("Compound interest calculator | Terminal");
  await page.reload();
  const chart = page.locator('[data-slot="chart"]');
  await expect(chart.locator(".recharts-area-area")).toHaveCount(3);
  for (const colorScheme of ["light", "dark"]) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator("html")).toHaveAttribute(
      "data-theme",
      colorScheme,
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.screenshot({
      path: testInfo.outputPath(`calculator-${colorScheme}.png`),
      fullPage: true,
      animations: "disabled",
    });
  }
  if (isMobile) await chart.tap();
  else await chart.hover();
  await expect(chart.locator(".recharts-tooltip-wrapper")).toContainText(
    "Interest on interest",
  );
  await page.getByLabel("Initial investment").fill("100000");
  await page.getByLabel("Monthly contribution").fill("");
  await page.getByLabel("Annual interest rate").fill("20");
  await page.getByRole("combobox", { name: "Compounding frequency" }).click();
  await page.getByRole("option", { name: "Yearly" }).click();
  await expect(page.getByText("$3,833,759.99", { exact: true })).toBeVisible();
  await expect(page.getByText("$3,733,759.99", { exact: true })).toBeVisible();
  await page.getByRole("tab", { name: "Table" }).click();
  const table = page.getByRole("table");
  await expect(table.getByRole("row").last()).toContainText("$3,833,759.99");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.getByLabel("Months").fill("12");
  await expect(table).toHaveCount(0);
  await expect(page.getByLabel("Months")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(table.getByRole("row").last()).toContainText("$130,000.00");
  await page.getByRole("combobox", { name: "Currency" }).click();
  await page.getByRole("option", { name: "MYR" }).click();
  await expect(table.getByRole("row").last()).toContainText(/RM\s*130,000.00/);
});
