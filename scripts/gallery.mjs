/**
 * Galerie d'exemples réels : analyse quelques sites publics avec le même
 * moteur que le worker (src/engine), dans un Chromium local piloté par
 * Playwright, puis écrit src/data/gallery.json (extrait des jetons).
 *
 * Usage : node scripts/gallery.mjs [https://site1 https://site2 …]
 */
import { build } from "esbuild";
import { chromium } from "@playwright/test";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const tmp = join(root, "node_modules", ".gallery");
const SITES = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ["https://stripe.com", "https://linear.app", "https://www.wikipedia.org", "https://www.gov.uk", "https://vercel.com", "https://github.com"];
const WIDTHS = [375, 768, 1024, 1440];

await rm(tmp, { recursive: true, force: true });
await build({
  stdin: {
    contents: `export * from "./src/engine/collect.ts"; export { analyze } from "./src/engine/analyze.ts"; export { toSnapshot } from "./src/lib/snapshot.ts";`,
    resolveDir: root,
    loader: "ts",
  },
  bundle: true,
  format: "esm",
  platform: "node",
  outfile: join(tmp, "engine.mjs"),
});
const { prepareInPage, collectInPage, sampleResponsiveInPage, analyze, toSnapshot } = await import(pathToFileURL(join(tmp, "engine.mjs")).href);

const browser = await chromium.launch();
const out = [];
for (const url of SITES) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  try {
    const res = await page.goto(url, { waitUntil: "networkidle", timeout: 45_000 }).catch(() => page.goto(url, { waitUntil: "load", timeout: 45_000 }));
    if (!res || res.status() >= 400) throw new Error(`réponse ${res?.status()}`);
    await page.evaluate(prepareInPage);
    const base = await page.evaluate(collectInPage);
    const responsive = [];
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(350);
      responsive.push(await page.evaluate(sampleResponsiveInPage));
    }
    out.push(toSnapshot(analyze({ ...base, url: page.url(), responsive })));
    console.log(`ok   ${url}`);
  } catch (err) {
    console.log(`échec ${url} : ${err instanceof Error ? err.message : err}`);
  } finally {
    await page.close();
  }
}
await browser.close();
await mkdir(join(root, "src", "data"), { recursive: true });
await writeFile(join(root, "src", "data", "gallery.json"), JSON.stringify(out, null, 2) + "\n");
await rm(tmp, { recursive: true, force: true });
console.log(`${out.length} site(s) écrits dans src/data/gallery.json`);
