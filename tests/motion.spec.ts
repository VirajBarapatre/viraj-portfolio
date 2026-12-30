import { expect, test } from "@playwright/test";
test.use({ reducedMotion: "no-preference" });
for (const width of [375, 768, 1295]) {
  test("Stable hero switch at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 812 });
    await page.goto("/");
    await expect(page.locator(".selector button").first()).toBeEnabled();
    await page.evaluate(() => document.fonts.ready);
    const control = page.locator(".visual-toggle");
    const positions = () =>
      page.evaluate(() =>
        [".visual-toggle", ".stats", "#projects"].map((s) => {
          const rect = document.querySelector(s)!.getBoundingClientRect();
          return [rect.top + scrollY, rect.left, rect.width].map(Math.round);
        }),
      );
    const results = page.locator(".hero-results");
    await expect(results).toHaveAttribute("inert", "");
    await expect(results).toHaveCSS("opacity", "0");
    await expect(page.locator(".art img")).toHaveAttribute("fetchpriority", "high");
    await expect(
      page.locator('link[rel="preload"][as="image"][imagesrcset*="trefoil"]'),
    ).toHaveCount(1);
    const before = await positions();
    await control.click();
    await expect(page.getByRole("button", { name: "Answer quality" })).toBeVisible();
    expect(await positions()).toEqual(before);
    await expect(page.locator(".hero-results")).toHaveCSS("opacity", "1");
    await expect(page.locator(".cloud-layer")).toHaveCSS("visibility", "hidden");
    expect(await positions()).toEqual(before);
    await page.screenshot({ path: "test-results/results-" + width + ".jpg" });
    await control.click();
    await expect(results).toHaveAttribute("inert", "");
    await expect(results).toHaveCSS("opacity", "0");
    await expect(page.locator(".art")).toBeVisible();
    await expect(page.locator(".cloud-layer")).toHaveCSS("opacity", "1");
    expect(await positions()).toEqual(before);
    await expect(page.locator(".art img")).toHaveCSS("animation-iteration-count", "infinite");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator(".art img")).toHaveCSS("animation-name", "none");
    await expect(page.locator(".cloud-layer")).toHaveCSS("transition-duration", "0s");
  });
}
test("landscape menu shows all destinations", async ({ page }) => {
  await page.setViewportSize({ width: 740, height: 360 });
  await page.goto("/");
  await expect(page.locator(".selector button").first()).toBeEnabled();
  await page.locator(".menu").click();
  const menu = page.locator("header nav");
  await expect(menu).toBeVisible();
  expect(await menu.evaluate((el) => el.scrollHeight - el.clientHeight)).toBeLessThanOrEqual(1);
  await expect(menu.getByText("Contact")).toBeInViewport({ ratio: 1 });
});
test("motion-enabled gallery, project, chart and case navigation", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.locator(".selector button").first()).toBeEnabled();
  await page.locator(".theme:visible").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.locator(".selector button").nth(2).click();
  await expect(page.locator(".case-heading")).toContainText("Pricing");
  await page.getByRole("button", { name: "Show highest profit" }).click();
  await expect(page.locator('.readings strong [aria-hidden="true"]').last()).toHaveText("$301,075");
  await page.getByText("Full case study").click();
  await expect(page.locator(".study h1")).toContainText("Dynamic Pricing");
  await expect(page.locator(".study .demo")).toBeEnabled();
  await page.locator(".study nav a").last().click();
  await expect(page.locator("h1")).toContainText("AML Sentinel");
  await page.locator(".study nav a").first().click();
  await expect(page.locator("h1")).toContainText("Dynamic Pricing");
  await page.goto("/#credentials");
  const filter = page.getByRole("button", { name: "Certifications", exact: true });
  await filter.click();
  await expect(page.locator(".credential")).toHaveCount(2);
  await page.locator(".credential").first().click();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".certificate-stage img.loaded")).toHaveAttribute(
    "src",
    /computer-science/,
  );
  await page.keyboard.press("Escape");
  await page.locator(".filters button").first().click();
  await expect(page.locator(".credential")).toHaveCount(9);
  expect(errors).toEqual([]);
});
