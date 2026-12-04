/**
 * Instantané d'une analyse : l'essentiel des jetons, assez petit pour la
 * galerie (src/data/gallery.json), l'historique local et la comparaison.
 */
import type { DesignTokens, TypeToken } from "@/engine/types";

export type Snapshot = {
  url: string;
  host: string;
  measuredAt: string;
  colors: Record<string, string>;
  fonts: { display: string | null; body: string | null; loaded: string[] };
  typography: Record<string, TypeToken>;
  rounded: Record<string, string>;
  contrast: { pass: number; total: number };
};

export const toSnapshot = (t: DesignTokens): Snapshot => ({
  url: t.source.url,
  host: new URL(t.source.url).hostname.replace(/^www\./, ""),
  measuredAt: t.source.extractedAt.slice(0, 10),
  colors: Object.fromEntries(Object.entries(t.colors).slice(0, 8)),
  fonts: t.fonts,
  typography: Object.fromEntries(Object.entries(t.typography).slice(0, 4)),
  rounded: t.rounded,
  contrast: { pass: t.contrast.filter((c) => c.aa).length, total: t.contrast.length },
});

/* Historique : écrit seulement quand le visiteur clique « Garder sur cet appareil ». */
const KEY = "kz-history";
const MAX = 12;

export const readHistory = (): Snapshot[] => {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(list) ? (list as Snapshot[]).filter((s) => s && typeof s.host === "string" && s.colors) : [];
  } catch {
    return [];
  }
};

const write = (list: Snapshot[]) => {
  if (list.length) localStorage.setItem(KEY, JSON.stringify(list));
  else localStorage.removeItem(KEY);
  window.dispatchEvent(new Event("kz-history"));
};

export const saveToHistory = (s: Snapshot) => write([s, ...readHistory().filter((x) => x.url !== s.url)].slice(0, MAX));
export const removeFromHistory = (url: string) => write(readHistory().filter((x) => x.url !== url));
export const clearHistory = () => write([]);

/** Palette en PNG (1200 px de large), téléchargée sans passer par un serveur. */
export const downloadPalette = (s: Snapshot) => {
  const entries = Object.entries(s.colors);
  const w = 1200;
  const col = w / Math.max(entries.length, 1);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = 420;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, 420);
  entries.forEach(([name, hex], i) => {
    ctx.fillStyle = hex;
    ctx.fillRect(i * col, 0, col, 300);
    ctx.fillStyle = "#14161a";
    ctx.font = "600 20px system-ui, sans-serif";
    ctx.fillText(name, i * col + 16, 340);
    ctx.fillStyle = "#5b6270";
    ctx.font = "18px ui-monospace, monospace";
    ctx.fillText(hex, i * col + 16, 368);
  });
  ctx.fillStyle = "#5b6270";
  ctx.font = "16px system-ui, sans-serif";
  ctx.fillText(`${s.host} · ${s.measuredAt}`, 16, 404);
  canvas.toBlob((blob) => {
    if (!blob) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `palette-${s.host}.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }, "image/png");
};
