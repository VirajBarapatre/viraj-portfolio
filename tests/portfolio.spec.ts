import { test, expect } from "@playwright/test";
import { slugs } from "../src/lib/portfolio";
import { readdirSync } from "node:fs";
const origin = "http://127.0.0.1:5173";
for (const slug of ["", ...slugs])
  test("layout, assets and accessibility /" + slug, async ({ page, request }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const url = slug ? "/projects/" + slug : "/";
    const response = await page.goto(url);
    expect(response?.status()).toBe(200);
    const image = slug ? "/work/" + slug + "-share.jpg" : "/share.jpg";
    expect(await response?.text()).toContain(image);
    await expect(page.locator("h1")).toHaveCount(1);
    await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
    for (const width of [1440, 768, 390, 375, 320]) {
      await page.setViewportSize({ width, height: 840 });
      expect
        .soft(
          await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
          String(width),
        )
        .toBeLessThanOrEqual(1);
      if (width === 375 || width === 1440) {
        await page.screenshot({ path: "test-results/" + (slug || "home") + width + ".jpg" });
        const violations = await page.evaluate(async () =>
          (
            await (window as unknown as { axe: typeof import("axe-core") }).axe.run(document, {
              runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] },
            })
          ).violations.map((v) => [v.id, v.nodes.slice(0, 4).map((n) => n.target)]),
        );
        expect.soft(violations).toEqual([]);
      }
    }
    const urls = await page
      .locator("a[href],img[src]")
      .evaluateAll((nodes) =>
        nodes.map((n) => n.getAttribute("href") || n.getAttribute("src") || ""),
      );
    for (const item of new Set([...urls, image])) {
      if (item.startsWith("#")) expect(await page.locator(item).count(), item).toBe(1);
      if (item.startsWith("/")) expect((await request.get(item)).status(), item).toBe(200);
    }
    expect(errors).toEqual([]);
  });
test("all certificate files, keyboard viewer and filters", async ({ page, request }) => {
  const files = readdirSync("public/certificates");
  expect(files.length).toBe(18);
  for (const f of files) expect((await request.get("/certificates/" + f)).status()).toBe(200);
  await page.goto("/");
  await page.setViewportSize({ width: 375, height: 812 });
  await page.locator(".expand-list").click();
  await expect(page.locator(".credential")).toHaveCount(9);
  await page.locator(".credential").first().click();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".viewer a")).toHaveAttribute("href", /computer-science.pdf/);
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Job simulations", exact: true }).click();
  await expect(page.locator(".credential")).toHaveCount(3);
});
test("mobile menu, theme, modal, resume and results", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.locator(".menu").click();
  await page.keyboard.press("Escape");
  await expect(page.locator(".menu")).toHaveAttribute("aria-expanded", "false");
  await page.locator(".theme:visible").click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.locator(".resume:visible").click();
  const chooser = page.getByRole("dialog");
  await expect(chooser.getByRole("link")).toHaveCount(3);
  const download = page.waitForEvent("download");
  await chooser.getByRole("link", { name: "Data and Business Analysis" }).click();
  expect((await download).suggestedFilename()).toContain("Resume");
  await page.keyboard.press("Escape");
  await page.locator(".ask").click();
  await page.getByLabel("Question about Viraj").fill("AML Sentinel");
  await page.keyboard.press("Enter");
  await page.getByRole("button", { name: "Limitations" }).click();
  await expect(page.getByRole("log")).toContainText("true positives");
  await page.keyboard.press("Escape");
  await page.locator(".visual-toggle").click();
  await page.locator(".hero-results .choices button").last().click();
  await expect(page.locator(".hero-results")).toContainText("39 / 40");
});
test("share the pricing demo and restore controls", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin });
  await page.goto("/");
  await page.locator(".selector button").nth(2).click();
  await page.getByRole("button", { name: "iPad Air" }).click();
  await expect(page).toHaveURL(/product=2/);
  await page.getByRole("slider").press("ArrowRight");
  await expect(page).toHaveURL(/price=26/);
  await page.locator(".copy-link").click();
  const url = await page.evaluate(() => navigator.clipboard.readText());
  expect(url).toContain("/projects/dynamic-pricing?");
  await page.goto(url);
  await page.reload();
  await expect(page.getByRole("slider")).toHaveValue("26");
  await expect(page.getByRole("button", { name: "iPad Air" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.locator(".finding")).toContainText("iPad Air at $1,131.18");
  await page.getByRole("link", { name: "Portfolio", exact: true }).click();
  await expect(page.getByRole("slider")).toHaveValue("26");
  await expect(page.getByRole("button", { name: "iPad Air" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.getByText("Full case study").click();
  await page.locator(".study nav a").last().click();
  await expect(page).toHaveURL(/aml-sentinel/);
  await page.getByRole("slider").press("ArrowLeft");
  await expect(page).toHaveURL(/threshold=59/);
  await page.reload();
  await expect(page.getByRole("slider")).toHaveValue("59");
});
test("invalid state and missing routes", async ({ page }) => {
  await page.goto("/projects/dynamic-pricing?price=-1&product=99&stage=4");
  await expect(page.getByRole("slider")).toHaveValue("25");
  expect((await page.goto("/projects/unlisted"))?.status()).toBe(404);
  await expect(page.getByText("Explore projects")).toBeVisible();
});
test("report, tool, illustration and architecture deep links", async ({ page }) => {
  for (const [slug, key, value] of [
    ["nifty-market-pipeline", "report", "2"],
    ["agentic-rag", "tool", "1"],
    ["campuseye", "frame", "2"],
  ]) {
    await page.goto("/projects/" + slug);
    await page.locator(".demo > div > .choices button").last().click();
    await expect(page).toHaveURL(new RegExp(key + "=" + value));
    await page.locator(".stages button").nth(1).click();
    await expect(page).toHaveURL(/stage=1/);
    await page.reload();
    await expect(page.locator(".demo > div > .choices button").last()).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(page.locator(".stages button").nth(1)).toHaveAttribute("aria-pressed", "true");
    if (key === "report") {
      await page.locator(".report").click();
      await expect(page.locator(".viewer img")).toHaveAttribute("src", /pipeline-health.png/);
      await page.keyboard.press("Escape");
    }
  }
});
test("remote failure preserves local history", async ({ page }) => {
  let remote = false;
  await page.route("https://virajs-ask-my-portfolio.streamlit.app/**", (route) => {
    remote = true;
    return route.abort();
  });
  await page.goto("/projects/ask-my-portfolio");
  await page.getByRole("button", { name: "Internship" }).click();
  expect(remote).toBe(false);
  await page.getByRole("button", { name: "Live RAG" }).click();
  await expect.poll(() => remote).toBe(true);
  await page.getByRole("button", { name: "Local answers" }).click();
  await expect(page.getByRole("log")).toContainText("Trust Fintech");
});
test("light theme with motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.locator(".theme:visible").click();
  await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
  await page.locator(".intro").evaluate(async (el) => {
    await Promise.all(el.getAnimations({ subtree: true }).map((a) => a.finished));
  });
  const issues = await page.evaluate(async () =>
    (
      await (window as unknown as { axe: typeof import("axe-core") }).axe.run(document, {
        runOnly: ["color-contrast"],
      })
    ).violations.map((v) => v.nodes.map((n) => n.target)),
  );
  expect(issues).toEqual([]);
  await page.locator(".selector button").nth(5).click();
  await expect(page.locator(".case-heading")).toContainText("CampusEye");
});
