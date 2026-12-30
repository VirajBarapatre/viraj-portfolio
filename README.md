# Viraj Barapatre | AI & Data Engineer

A React and TanStack Start portfolio with six interactive projects, an evidence-linked assistant and a certificate viewer. The production preview serves the same client and server bundles as the Node handler in api/index.js.

## Local workflow

Use Node 24 or newer, npm and Chrome. Run `npx playwright install firefox webkit` for cross-browser tests. The GitHub Actions job uses Playwright Chromium, Firefox and WebKit on Linux.

```sh
npm ci
npm run dev
```

For a production preview, run the following commands. Open [localhost](http://localhost:5173) and restart the preview after each rebuild.

```sh
npm run check
npm run build
node preview.local.mjs
```

Run `npm test` in another terminal. Playwright also starts the production preview automatically if the port is free. The suite checks sourced answers, follow-ups, document links, five viewport widths, WCAG checks with axe, keyboard interactions, themes, share URLs, fallback behavior and missing pages. Run `npm run audit:site` against a running preview for a local Lighthouse JSON report in lighthouse.local. External services are deliberately excluded from CI.

## Evidence and maintenance

- [Nifty market pipeline](https://github.com/VirajBarapatre/nifty-market-elt-pipeline) uses three Power BI screenshots in public/work.
- [Agent evaluation](https://github.com/VirajBarapatre/Agentic-RAG-Portfolio) reports the 12 November 2026 run. The 40-question benchmark is separate from the local assistant regression suite.
- [Pricing simulator](https://github.com/VirajBarapatre/dynamic-pricing-simulator) uses synthetic inputs. See [evaluation notes](docs/pricing.md) for reproduction.
- [AML Sentinel](https://github.com/VirajBarapatre/AML-Sentinel-AI) has an independent, two-feature example with 150 synthetic profiles.
- [Ask My Portfolio](https://github.com/VirajBarapatre/ask-my-portfolio-rag) opens Streamlit on request. Local answers use topic aliases, project context, TF-IDF and a curated index. Keep src/lib/retrieve.ts aligned with src/lib/project-data.ts and tests/answers.spec.ts.
- [CampusEye](https://ieeexplore.ieee.org/document/11724117) is a team research project. The timeline is illustrative.
- Internship results and the SIG assessment are résumé figures. The Forage documents are training simulations.

To regenerate both responsive versions of the mathematical artwork, run `node --experimental-strip-types scripts/cloud.mjs`. The page uses the resulting WebP files and applies pointer tilt in the browser.

With the preview running, create a tmp directory and run `node --experimental-strip-types scripts/assets.mjs`. This renders project cards into public/work and a candidate résumé into tmp/resume.pdf. Review the one-page PDF before replacing public/resume.pdf.

## Deployment

Build with npm run build and retain dist/client, dist/server, api/index.js and vercel.json together. Set VITE_SITE_URL to the HTTPS origin of a connected domain before building to update canonical URLs, sharing metadata, sitemap and robots. Update the printed link in scripts/resume.html if the address changes. The default is https://viraj-portfolio-three.vercel.app.

The local preview records one route name per document view in .local/YYYY-MM-DD.log. CI and browsers sending DNT or Global Privacy Control skip counting. For deployment, optional server-only KV_REST_API_URL and KV_REST_API_TOKEN enable daily Redis hash counters with HINCRBY. Without those variables production counting is off. The counter excludes query strings, chat content, cookies, IP addresses and referrers. Counts represent page loads, including reloads.
