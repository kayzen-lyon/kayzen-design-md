/**
 * Design system Kayzen — direction A « Plan d'architecte » (refonte 2026-09).
 *
 * SOURCE UNIQUE des jetons. Le plugin Tailwind (`tailwind-plugin.ts`) en tire
 * les variables CSS `--kz-*` et les utilitaires `kz-*` ; la page publique
 * /design-system les affiche. On ne recopie jamais une valeur ailleurs.
 *
 * Préfixe `kz` : le nouveau système cohabite avec les jetons shadcn de
 * `index.css` le temps que chaque page migre. Aucun nom ne se chevauche.
 *
 * Ce fichier est chargé par tailwind.config.ts (jiti) : aucun import, aucun
 * alias `@/`, du TypeScript pur.
 */

/** Palette brute. Les composants n'y touchent pas : ils passent par les surfaces. */
export const palette = {
  ink: "#132944", //        marine profond de kayzen-lyon.com (bandeaux, pied de page)
  inkRaised: "#1f3b61", //  marine des titres, panneaux posés sur le marine
  inkSunken: "#0e2036",
  paper: "#ffffff", //      fond blanc de kayzen-lyon.com (DESIGN.md : canvas)
  paperRaised: "#ffffff",
  paperSunken: "#f2f5f7", // DESIGN.md : surface
  onInk: "#ffffff",
  onInkMuted: "#b4bfcd", // 8:1 sur marine
  onPaper: "#1f2937", //    DESIGN.md : ink
  onPaperMuted: "#586474", // DESIGN.md : body — 6,2:1 sur blanc
  /** Signal : l'orange Kayzen, poussé. UN seul accent : CTA, focus, balayage. */
  signal: "#f3bd49", //       or de kayzen-lyon.com : accent SUR MARINE seulement (8,4:1)
  signalHover: "#f6cd71",
  /** Le signal ne peut pas écrire sur papier (2,6:1) : sa version « encre ». */
  signalOnPaper: "#b7481f", // orange Kayzen (DESIGN.md : primary) — 5,6:1 sur blanc
  /** Calque « plan » : bleu de tirage. */
  plan: "#0f2233",
  planLine: "#9cc9ff",
} as const;

/**
 * Couleurs des scores : celles de Lighthouse, pour que nos jauges se lisent
 * comme ses rapports. Ce sont des couleurs de DONNÉES, cantonnées aux jauges
 * et aux mesures — jamais un bouton, un lien ou un fond. C'est ce qui garde
 * l'orange seul accent de l'interface.
 */
export const scoreColors = {
  onInk: { good: "#0cce6b", average: "#ffa400", poor: "#ff4e42" },
  onPaper: { good: "#0a7d42", average: "#9a5800", poor: "#c42b1c" },
} as const;

/** Seuils de Lighthouse : ≥ 90 réussi, 50–89 moyen, < 50 échec. */
export const scoreBand = (v: number) => (v >= 90 ? "good" : v >= 50 ? "average" : "poor");

/**
 * Surfaces. Une section ne choisit pas une couleur, elle choisit une surface ;
 * la surface fixe fond, texte, filets, ombres, focus et couleurs de score.
 *   ink / paper       : fixes, quel que soit le thème ;
 *   base / contrast   : suivent le thème — `base` est l'encre en sombre (défaut
 *                       du site) et le papier en clair ; `contrast` l'inverse.
 *                       L'alternance encre/papier du brief survit ainsi à la
 *                       bascule de thème.
 */
export type SurfaceTokens = {
  bg: string;
  raised: string;
  sunken: string;
  fg: string;
  fgMuted: string;
  line: string;
  lineStrong: string;
  /** Contour des champs et contrôles : ≥ 3:1 (WCAG 1.4.11). */
  lineControl: string;
  accentText: string;
  /** Couleur des titres : marine sur blanc, comme kayzen-lyon.com. */
  heading: string;
  focus: string;
  shadow: string;
  scoreGood: string;
  scoreAverage: string;
  scorePoor: string;
};

export const surfaces: Record<"ink" | "paper", SurfaceTokens> = {
  ink: {
    bg: palette.ink,
    raised: palette.inkRaised,
    sunken: palette.inkSunken,
    fg: palette.onInk,
    fgMuted: palette.onInkMuted,
    line: "rgb(255 255 255 / 0.1)",
    lineStrong: "rgb(238 241 245 / 0.22)",
    lineControl: "#6c7788",
    accentText: palette.signal,
    heading: palette.onInk,
    focus: palette.signal,
    shadow: "0 0 0",
    scoreGood: scoreColors.onInk.good,
    scoreAverage: scoreColors.onInk.average,
    scorePoor: scoreColors.onInk.poor,
  },
  paper: {
    bg: palette.paper,
    raised: palette.paperRaised,
    sunken: palette.paperSunken,
    fg: palette.onPaper,
    fgMuted: palette.onPaperMuted,
    line: "#e0e5eb", //       DESIGN.md : hairline
    lineStrong: "rgb(31 41 55 / 0.15)",
    lineControl: "#7a8392",
    accentText: palette.signalOnPaper,
    heading: palette.inkRaised,
    focus: palette.signalOnPaper,
    shadow: "31 59 97", //    ombres teintées marine, comme kayzen-lyon.com
    scoreGood: scoreColors.onPaper.good,
    scoreAverage: scoreColors.onPaper.average,
    scorePoor: scoreColors.onPaper.poor,
  },
};

/** Familles. Outfit est déjà servie par le site ; JetBrains Mono est ajoutée. */
export const fonts = {
  display: ['"Outfit"', "ui-sans-serif", "system-ui", "sans-serif"],
  body: ['"Outfit"', "ui-sans-serif", "system-ui", "sans-serif"],
  mono: ['"JetBrains Mono"', "ui-monospace", '"SFMono-Regular"', "Menlo", "monospace"],
} as const;

type TypeStep = { size: string; lineHeight: string; letterSpacing: string; fontWeight?: string };

/**
 * Échelle typographique fluide. Les titres d'affichage sont serrés
 * (interlignage < 1, approche négative) ; le texte courant respire.
 */
export const typeScale: Record<string, TypeStep> = {
  hero: { size: "clamp(2.625rem, 3.9vw + 1rem, 5.25rem)", lineHeight: "0.97", letterSpacing: "-0.035em", fontWeight: "800" },
  display: { size: "clamp(2rem, 3.4vw + 0.5rem, 3.75rem)", lineHeight: "1.02", letterSpacing: "-0.03em", fontWeight: "800" },
  title: { size: "clamp(1.5rem, 1.4vw + 1rem, 2.25rem)", lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" },
  subtitle: { size: "1.375rem", lineHeight: "1.25", letterSpacing: "-0.01em", fontWeight: "700" },
  lede: { size: "clamp(1.0625rem, 0.3vw + 1rem, 1.1875rem)", lineHeight: "1.6", letterSpacing: "0" },
  body: { size: "1rem", lineHeight: "1.6", letterSpacing: "0" },
  small: { size: "0.875rem", lineHeight: "1.5", letterSpacing: "0" },
  /** Annotations, étapes, scores : toujours en mono. */
  label: { size: "0.75rem", lineHeight: "1.4", letterSpacing: "0.02em", fontWeight: "500" },
};

/**
 * Rayons. Règle de concentricité : un élément posé dans un autre avec un
 * retrait p prend `rayon extérieur − p` (voir l'utilitaire `kz-r-inner`).
 * La direction A est nette : petits rayons, jamais de pilule sauf les pastilles.
 */
/** Rayons de kayzen-lyon.com (DESIGN.md : 12 / 16 / 24 px, boutons en pilule). */
export const radii = { xs: "2px", sm: "8px", md: "12px", lg: "16px", xl: "24px", pill: "999px" } as const;

/**
 * Ombres multicouches, teintées par la surface (`--kz-shadow-rgb`) plutôt que
 * noires, et un liseré intérieur à la place d'une bordure pleine.
 */
export const shadows = {
  ring: "0 0 0 1px var(--kz-line)",
  1: "0 0 0 1px var(--kz-line), 0 1px 2px rgb(var(--kz-shadow-rgb) / 0.12)",
  2: "0 0 0 1px var(--kz-line), 0 1px 1px rgb(var(--kz-shadow-rgb) / 0.12), 0 8px 20px -8px rgb(var(--kz-shadow-rgb) / 0.3)",
  3: "0 0 0 1px var(--kz-line), 0 1px 1px rgb(var(--kz-shadow-rgb) / 0.16), 0 12px 24px -8px rgb(var(--kz-shadow-rgb) / 0.32), 0 40px 80px -24px rgb(var(--kz-shadow-rgb) / 0.45)",
} as const;

/** Mise en page : grille 12 colonnes (4 sous 768 px), marges généreuses. */
export const layout = {
  max: "1440px",
  gutter: "clamp(16px, 4vw, 56px)",
  columnGap: "24px",
  columnGapMobile: "16px",
  headerHeight: "72px",
  sectionY: "clamp(72px, 10vw, 140px)",
} as const;

/** Plans d'empilement : on ne tape plus de z-index au hasard. */
export const zIndex = { base: 0, raised: 10, sticky: 20, header: 30, overlay: 40, modal: 50, toast: 60 } as const;
