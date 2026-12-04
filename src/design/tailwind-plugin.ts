/**
 * Pont entre les jetons (`tokens.ts`, `motion.ts`) et Tailwind.
 *
 *  - `kzPlugin` pose les variables CSS `--kz-*` sur :root, les classes de
 *    surface (`kz-surface-ink|paper|base|contrast`) et les utilitaires de
 *    mise en page (`kz-container`, `kz-grid`, `kz-r-inner`) ;
 *  - `kzTheme` étend le thème : `bg-kz-bg`, `text-kz-muted`, `font-kz-mono`,
 *    `text-kz-hero`, `rounded-kz-md`, `shadow-kz-2`, `ease-kz-out`,
 *    `duration-kz-ui`, `z-kz-header`…
 *
 * Les couleurs de surface passent par des variables : un même composant
 * s'affiche juste sur encre comme sur papier, sans variante.
 */
import plugin from "tailwindcss/plugin";
import { duration, easing } from "./motion";
import { fonts, layout, palette, radii, shadows, surfaces, typeScale, zIndex, type SurfaceTokens } from "./tokens";

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);

/** "#rrggbb" → "h s% l%" : le format des jetons shadcn d'index.css. */
const hsl = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  const sat = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let h = 0;
  if (d !== 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
  }
  h = Math.round(h * 60 + 360) % 360;
  return `${h} ${Math.round(sat * 100)}% ${Math.round(l * 100)}%`;
};

/**
 * Passerelle vers les jetons shadcn : DANS une surface kz, les composants
 * historiques (configurateur, accordéons…) prennent la palette de la refonte
 * sans être réécrits. Hors surface kz, rien ne change.
 */
const legacyBridge = (s: SurfaceTokens, name: "ink" | "paper") => {
  // Boutons orange à texte blanc sur les deux surfaces, comme kayzen-lyon.com.
  const primary = palette.signalOnPaper;
  const onPrimary = palette.paperRaised;
  const border = name === "ink" ? "#2a4466" : "#e0e5eb";
  return {
    "--background": hsl(s.bg),
    "--foreground": hsl(s.fg),
    "--card": hsl(s.raised),
    "--card-foreground": hsl(s.fg),
    "--popover": hsl(s.raised),
    "--popover-foreground": hsl(s.fg),
    "--muted": hsl(s.sunken),
    "--muted-foreground": hsl(s.fgMuted),
    "--secondary": hsl(s.sunken),
    "--secondary-foreground": hsl(s.fg),
    "--accent": hsl(s.fg),
    "--accent-foreground": hsl(s.bg),
    "--primary": hsl(primary),
    "--primary-foreground": hsl(onPrimary),
    "--ring": hsl(s.focus),
    "--border": hsl(border),
    "--border-strong": hsl(s.lineControl),
    "--input": hsl(s.lineControl),
    "--navy": hsl(s.heading),
    "--surface-sunken": hsl(s.sunken),
    "--surface-elevated": hsl(s.raised),
  };
};

const surfaceVars = (s: SurfaceTokens) => ({
  "--kz-bg": s.bg,
  "--kz-raised": s.raised,
  "--kz-sunken": s.sunken,
  "--kz-fg": s.fg,
  "--kz-fg-muted": s.fgMuted,
  "--kz-line": s.line,
  "--kz-line-strong": s.lineStrong,
  "--kz-line-control": s.lineControl,
  "--kz-accent-text": s.accentText,
  "--kz-heading": s.heading,
  "--kz-focus": s.focus,
  "--kz-shadow-rgb": s.shadow,
  "--kz-score-good": s.scoreGood,
  "--kz-score-average": s.scoreAverage,
  "--kz-score-poor": s.scorePoor,
});

const paint = { backgroundColor: "var(--kz-bg)", color: "var(--kz-fg)" };

export const kzPlugin = plugin(({ addBase, addComponents, addUtilities }) => {
  addBase({
    ":root": {
      ...Object.fromEntries(Object.entries(palette).map(([k, v]) => [`--kz-${kebab(k)}`, v])),
      ...Object.fromEntries(Object.entries(easing).map(([k, v]) => [`--kz-ease-${kebab(k)}`, v])),
      ...Object.fromEntries(Object.entries(duration).map(([k, v]) => [`--kz-dur-${kebab(k)}`, `${v}ms`])),
      ...Object.fromEntries(Object.entries(radii).map(([k, v]) => [`--kz-r-${k}`, v])),
      ...Object.fromEntries(Object.entries(zIndex).map(([k, v]) => [`--kz-z-${k}`, String(v)])),
      "--kz-font-display": fonts.display.join(", "),
      "--kz-font-body": fonts.body.join(", "),
      "--kz-font-mono": fonts.mono.join(", "),
      "--kz-max": layout.max,
      "--kz-gutter": layout.gutter,
      "--kz-col-gap": layout.columnGapMobile,
      "--kz-header-h": layout.headerHeight,
      "--kz-section-y": layout.sectionY,
      // Hors de toute surface déclarée, les composants suivent le thème.
      ...surfaceVars(surfaces.paper),
    },
    ".dark": surfaceVars(surfaces.ink),
    "@media (min-width: 768px)": { ":root": { "--kz-col-gap": layout.columnGap } },
  });

  const ink = { ...surfaceVars(surfaces.ink), ...legacyBridge(surfaces.ink, "ink") };
  const paper = { ...surfaceVars(surfaces.paper), ...legacyBridge(surfaces.paper, "paper") };
  addComponents({
    ".kz-surface-ink": { ...ink, ...paint, colorScheme: "dark" },
    ".kz-surface-paper": { ...paper, ...paint, colorScheme: "light" },
    // `base` suit le thème, `contrast` le contredit : l'alternance survit à la bascule.
    ".kz-surface-base": { ...paper, ...paint, colorScheme: "light" },
    ".dark .kz-surface-base": { ...ink, colorScheme: "dark" },
    ".kz-surface-contrast": { ...ink, ...paint, colorScheme: "dark" },
    ".dark .kz-surface-contrast": { ...paper, colorScheme: "light" },
    /* « Ton » : les variables d'une surface SANS peindre de fond — pour la
       chrome translucide (en-tête), qui garde son matériau propre. */
    ".kz-tone-base": paper,
    ".dark .kz-tone-base": ink,
    /* index.css peint tous les titres en navy, graisse 800, chiffres tabulaires :
       dans une surface kz, un titre suit la surface. La graisse vient de
       l'échelle typographique (`text-kz-*`), qui la fixe à chaque palier. */
    ":is(.kz-surface-ink, .kz-surface-paper, .kz-surface-base, .kz-surface-contrast) :where(h1, h2, h3, h4, h5, h6)": {
      color: "var(--kz-heading)",
      fontVariantNumeric: "normal",
    },
  });

  addUtilities({
    ".kz-container": {
      width: "100%",
      maxWidth: "var(--kz-max)",
      marginInline: "auto",
      paddingInline: "var(--kz-gutter)",
    },
    ".kz-grid": {
      display: "grid",
      gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
      columnGap: "var(--kz-col-gap)",
      "@media (min-width: 768px)": { gridTemplateColumns: "repeat(12, minmax(0, 1fr))" },
    },
    /* Rayon concentrique : poser `--kz-r-outer` et `--kz-pad` sur le parent. */
    ".kz-r-inner": { borderRadius: "max(0px, calc(var(--kz-r-outer) - var(--kz-pad)))" },
    ".kz-tabular": { fontVariantNumeric: "tabular-nums" },
  });
});

const scale = Object.fromEntries(
  Object.entries(typeScale).map(([k, t]) => [
    `kz-${k}`,
    [t.size, { lineHeight: t.lineHeight, letterSpacing: t.letterSpacing, ...(t.fontWeight ? { fontWeight: t.fontWeight } : {}) }],
  ]),
);

export const kzTheme = {
  colors: {
    kz: {
      bg: "var(--kz-bg)",
      raised: "var(--kz-raised)",
      sunken: "var(--kz-sunken)",
      fg: "var(--kz-fg)",
      muted: "var(--kz-fg-muted)",
      line: "var(--kz-line)",
      "line-strong": "var(--kz-line-strong)",
      control: "var(--kz-line-control)",
      accent: "var(--kz-accent-text)",
      focus: "var(--kz-focus)",
      signal: palette.signal,
      "signal-hover": palette.signalHover,
      ink: palette.ink,
      paper: palette.paper,
    },
  },
  fontFamily: {
    "kz-display": [...fonts.display],
    "kz-body": [...fonts.body],
    "kz-mono": [...fonts.mono],
  },
  fontSize: scale,
  borderRadius: Object.fromEntries(Object.entries(radii).map(([k, v]) => [`kz-${k}`, v])),
  boxShadow: Object.fromEntries(Object.entries(shadows).map(([k, v]) => [`kz-${k}`, v])),
  transitionTimingFunction: Object.fromEntries(Object.entries(easing).map(([k, v]) => [`kz-${kebab(k)}`, v])),
  transitionDuration: Object.fromEntries(Object.entries(duration).map(([k, v]) => [`kz-${kebab(k)}`, `${v}ms`])),
  zIndex: Object.fromEntries(Object.entries(zIndex).map(([k, v]) => [`kz-${k}`, String(v)])),
  maxWidth: { kz: layout.max },
  spacing: { "kz-gutter": "var(--kz-gutter)", "kz-section": "var(--kz-section-y)", "kz-header": "var(--kz-header-h)" },
};
