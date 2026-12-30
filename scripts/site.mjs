import { loadEnv } from "vite";
import { writeFileSync } from "node:fs";
import { site, slugs } from "../src/lib/portfolio.ts";
const origin = new URL(loadEnv("production", process.cwd()).VITE_SITE_URL || site).origin;
if (!origin.startsWith("https://")) throw Error("Set an HTTPS site URL");
writeFileSync(
  "public/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n",
);
const urls = ["/", ...slugs.map((s) => "/projects/" + s)];
writeFileSync(
  "public/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((p) => "  <url><loc>" + origin + p + "</loc></url>").join("\n") +
    "\n</urlset>\n",
);
