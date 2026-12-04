/**
 * Signale les pages du sitemap aux moteurs compatibles IndexNow (Bing,
 * Yandex, Seznam…). Gratuit, sans compte : la clé est publique par conception
 * et servie à la racine du site. À lancer après un déploiement.
 */
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const KEY = "4830f1f0753f6bbc50782627f0932a48";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sitemap = await readFile(join(root, "dist", "sitemap.xml"), "utf8");
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error("dist/sitemap.xml ne contient aucune adresse : lancez npm run build d'abord.");
const host = new URL(urlList[0]).host;
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key: KEY, keyLocation: `https://${host}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow : ${urlList.length} adresses envoyées pour ${host}, réponse ${res.status}`);
if (res.status >= 400) process.exitCode = 1;
