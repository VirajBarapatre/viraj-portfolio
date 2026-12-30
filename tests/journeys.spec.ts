import { test, expect } from "@playwright/test";
test("mobile discovery and price round trip", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.locator(".project-picker select").selectOption("2");
  await page.getByRole("button", { name: "iPad Air" }).click();
  await expect(page).toHaveURL(/product=2/);
  await page.getByRole("button", { name: "Show highest profit" }).click();
  await expect(page).toHaveURL(/price=26/);
  await page.getByText("Full case study").click();
  await expect(page.locator(".finding")).toContainText("iPad Air at $1,131.18");
  await page.getByText("All projects", { exact: true }).click();
  await expect(page.getByRole("slider")).toHaveValue("26");
  await expect(page.locator(".project-picker select")).toHaveValue("2");
});
test("agent decision and investigation queue", async ({ page }) => {
  await page.goto("/projects/agentic-rag");
  await page.getByRole("button", { name: "Calculate" }).click();
  await expect(page.locator(".decision")).toContainText("92.5%");
  await page.goto("/projects/aml-sentinel");
  await page.locator(".review-queue button").first().click();
  await expect(page).toHaveURL(/profile=/);
  await page.reload();
  await expect(page.locator(".review-queue button").first()).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(page.locator(".review-queue button").first()).toHaveAttribute(
    "aria-pressed",
    "false",
  );
});
test("point cloud draws on the homepage", async ({ page }) => {
  await page.goto("/");
  await expect
    .poll(() =>
      page
        .locator(".art img")
        .evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0),
    )
    .toBe(true);
});
test("keyboard shortcuts and assistant follow-up", async ({ page }) => {
  await page.goto("/");
  await page.locator(".skip-content").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const firstProject = page.locator(".selector button").first();
  await expect(firstProject).toBeEnabled();
  await firstProject.focus();
  await expect(firstProject).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(page.locator(".case-heading")).toContainText("Agentic RAG");
  await page.locator(".ask").click();
  for (const q of ["Tell me about CampusEye", "Was it a team project?"]) {
    await page.getByRole("textbox").fill(q);
    await page.keyboard.press("Enter");
  }
  await expect(page.getByRole("log")).toContainText("four-person");
});
test("artwork stays transparent during tilt in both themes", async ({ page, browserName }) => {
  await page.setViewportSize({ width: 1295, height: 686 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator(".selector button").first()).toBeEnabled();
  const art = page.locator(".art"),
    img = art.locator("img");
  for (const size of [520, 600, 900, 1200]) {
    const alpha = await page.evaluate(async (size) => {
      const image = new Image();
      const extension = document
        .querySelector<HTMLImageElement>(".art img")!
        .currentSrc.includes(".avif")
        ? ".avif?v=1"
        : ".webp?v=2";
      image.src = "/work/trefoil-" + size + extension;
      await image.decode();
      const c = document.createElement("canvas");
      c.width = 100;
      c.height = 100;
      const ctx = c.getContext("2d")!;
      ctx.drawImage(image, 0, 0, 100, 100);
      return [
        [0, 0],
        [99, 0],
        [0, 99],
        [99, 99],
        [50, 50],
      ].map(([x, y]) => ctx.getImageData(x, y, 1, 1).data[3]);
    }, size);
    expect(alpha.slice(0, 4)).toEqual([0, 0, 0, 0]);
  }
  for (const theme of ["dark", "light"]) {
    if (theme === "light") await page.locator(".theme:visible").click();
    await art.hover();
    await art.hover({ position: { x: 26, y: 85 } });
    await expect(img).toHaveCSS("mix-blend-mode", "normal");
    if (await page.evaluate(() => matchMedia("(pointer:fine)").matches))
      await expect.poll(() => img.evaluate((el) => el.style.rotate)).not.toBe("");
    await page.screenshot({ path: "test-results/tilt-" + browserName + "-" + theme + ".jpg" });
    await page.mouse.move(1, 1);
    await expect.poll(() => img.evaluate((el) => el.style.rotate)).toBe("");
  }
});
