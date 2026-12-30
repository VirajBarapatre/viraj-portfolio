import { chromium } from "@playwright/test";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { slugs } from "../src/lib/portfolio.ts";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    reducedMotion: "reduce",
  });
  await p.goto(pathToFileURL(resolve("scripts/resume.html")).href);
  await p.pdf({ path: "tmp/resume.pdf", format: "A4", tagged: true, printBackground: true });
  for (const [i, slug] of slugs.entries()) {
    await p.goto("http://127.0.0.1:5173/projects/" + slug);
    await p.locator(".study h1").waitFor();
    await p.evaluate((i) => {
      const title = document.querySelector("h1").textContent,
        metric = document.querySelector(".finding strong").textContent;
      const topic = document.querySelector(".study .eyebrow").textContent.split("·")[0];
      const color = ["#84e6d6", "#aeaeff", "#84bdff", "#ffb497", "#f0cc85", "#88e0ff"][i];
      document.body.innerHTML =
        '<main style="height:630px;padding:75px;background:radial-gradient(ellipse at 95% 60%,#1d3049,transparent 64%),#090f19"><div style="display:flex;align-items:center;gap:20px;font-size:32px"><img width="55" src="/favicon.svg">Viraj Barapatre</div><div style="margin:70px 0 18px;font:24px monospace;text-transform:uppercase;letter-spacing:3px;color:' +
        color +
        '">0' +
        (i + 1) +
        " / " +
        topic +
        '</div><div style="font:94px Instrument Serif;color:white">' +
        title +
        '</div><div style="margin-top:56px;border-top:1px solid #456080;padding-top:26px;font-size:36px;color:' +
        color +
        '">' +
        metric +
        " &nbsp; · &nbsp; " +
        [
          "Power BI reports",
          "Agent evaluation",
          "Simulated demand",
          "Anomaly detection",
          "Document search",
          "Computer vision",
        ][i] +
        "</div></main>";
    }, i);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: "public/work/" + slug + "-share.jpg", quality: 93 });
  }
} finally {
  await browser.close();
}
