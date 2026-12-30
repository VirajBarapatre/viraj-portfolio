import { chromium } from "@playwright/test";
import { writeFileSync } from "node:fs";
import { drawCloud } from "../src/lib/draw-cloud.ts";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  await page.addScriptTag({ content: drawCloud.toString() });
  for (const size of [520, 600, 900, 1200]) {
    const url = await page.evaluate((width) => {
      const source = document.createElement("canvas");
      source.width = 1200;
      source.height = 1060;
      drawCloud(source.getContext("2d"), width <= 600);
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = (width * 1060) / 1200;
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(source, 0, 0, width, canvas.height);
      // Preserve alpha so the tilted image never exposes a rectangular backdrop.
      return canvas.toDataURL("image/webp", 0.86);
    }, size);
    writeFileSync(
      "public/work/trefoil-" + size + ".webp",
      Buffer.from(url.split(",")[1], "base64"),
    );
  }
} finally {
  await browser.close();
}
