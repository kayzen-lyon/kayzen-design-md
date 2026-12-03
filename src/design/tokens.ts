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
  ink: "#0d1621", //        encre de nuit, fond de base
  inkRaised: "#131f2d", //  cadres et panneaux posés sur l'encre
  inkSunken: "#0a111a",
  paper: "#f3f4f6", //      blanc cassé neutre-froid (pas de crème : décision du 2026-09-24)
  paperRaised: "#ffffff",
  paperSunken: "#e8eaee",
  onInk: "#eef1f5",
  onInkMuted: "#a3aebd", // 8,1:1 sur encre — AAA
  onPaper: "#0d1621",
  onPaperMuted: "#404a59", // AAA sur papier (le #4b5565 initial plafonnait à 6,85:1)
  /** Signal : l'orange Kayzen, poussé. UN seul accent : CTA, focus, balayage. */
  signal: "#ff6a3d", //       6,4:1 sur encre ; encre sur signal : 6,4:1
  signalHover: "#ff8559",
  /** Le signal ne peut pas écrire sur papier (2,6:1) : sa version « encre ». */
  signalOnPaper: "#b3400f", // 5,2:1 sur papier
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
    line: "rgb(238 241 245 / 0.08)",
    lineStrong: "rgb(238 241 245 / 0.22)",
    lineControl: "#6c7788",
    accentText: palette.signal,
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
    line: "rgb(13 22 33 / 0.1)",
    lineStrong: "rgb(13 22 33 / 0.2)",
    lineControl: "#7a8392",
    accentText: palette.signalOnPaper,
    focus: palette.signalOnPaper,
    shadow: "13 22 33",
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
  hero: { size: "clamp(2.625rem, 3.9vw + 1rem, 5.25rem)", lineHeight: "0.97", letterSpacing: "-0.035em", fontWeight: "600" },
  display: { size: "clamp(2rem, 3.4vw + 0.5rem, 3.75rem)", lineHeight: "1.02", letterSpacing: "-0.03em", fontWeight: "600" },
  title: { size: "clamp(1.5rem, 1.4vw + 1rem, 2.25rem)", lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "600" },
  subtitle: { size: "1.375rem", lineHeight: "1.25", letterSpacing: "-0.01em", fontWeight: "600" },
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
export const radii = { xs: "2px", sm: "4px", md: "6px", lg: "10px", xl: "14px", pill: "999px" } as const;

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
