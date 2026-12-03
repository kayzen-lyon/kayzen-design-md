/**
 * Mouvement — SOURCE UNIQUE des courbes, durées et cascades du site.
 *
 * Le plugin Tailwind en tire les variables CSS (`--kz-ease-out`,
 * `--kz-dur-ui`…) et les utilitaires (`ease-kz-out`, `duration-kz-ui`) ;
 * le JavaScript importe ces constantes. Une valeur de mouvement tapée en dur
 * ailleurs est un défaut (l'ancien index.css en compte cinq courbes
 * différentes, à résorber au fil de la migration).
 *
 * Les ressorts (gestes, aimant, tiroirs) restent dans `src/lib/motion-physics.ts`
 * (`SPRINGS`) : ce sont des paramètres physiques, pas des courbes.
 *
 * Règles (Emil Kowalski, brief §7) :
 *  - entrée / sortie : `out` ; jamais `ease-in` sur une entrée ;
 *  - déplacement d'un point à un autre : `inOut` ;
 *  - progression liée au défilement, boucle continue : `linear` ;
 *  - interface 150–250 ms ; section ou page 300–500 ms, au-delà : justifier ;
 *  - cascades de 30 à 60 ms, six éléments au plus ;
 *  - n'animer que transform, opacity, clip-path (filter léger) ;
 *  - rien sur les actions fréquentes (clavier, champs, raccourcis).
 */

/** Courbes. Les courbes natives de CSS sont trop molles pour une interface. */
export const easing = {
  /** Entrées, sorties, retours d'interface : démarre vite, se pose. */
  out: "cubic-bezier(0.23, 1, 0.32, 1)",
  /** Un élément déjà à l'écran qui va d'un point à un autre. */
  inOut: "cubic-bezier(0.77, 0, 0.175, 1)",
  /** Tiroirs et panneaux (courbe d'iOS, via Ionic). */
  drawer: "cubic-bezier(0.32, 0.72, 0, 1)",
  /** Sortie d'une page : s'efface sans s'attarder. Réservée aux sorties. */
  exit: "cubic-bezier(0.4, 0, 1, 1)",
  linear: "linear",
} as const;

/** Durées, en millisecondes. */
export const duration = {
  /** Appui sur un bouton (`:active` → scale 0,97). */
  press: 160,
  /** Survol, changement de couleur, petites transitions d'interface. */
  ui: 200,
  /** Ouverture d'un accordéon, d'un menu, d'un panneau. */
  reveal: 250,
  /** Balayage plan → fini d'une carte au survol : un déplacement sur toute
   *  la largeur du visuel, un peu plus long qu'une transition d'interface. */
  wipe: 320,
  /** Entrée d'une page (View Transitions). */
  pageIn: 260,
  /** Sortie d'une page : plus courte que l'entrée. */
  pageOut: 160,
  /** Entrée d'une section ou d'un bloc à l'écran. */
  section: 400,
  /** Compteurs et jauges qui montent à leur valeur, une seule fois. */
  count: 900,
  /** Séquence « du plan au vivant » en lecture automatique (hors défilement). */
  build: 4200,
} as const;

/** Cascades : l'écart entre deux éléments, et le plafond d'éléments animés. */
export const stagger = { step: 50, max: 6 } as const;

/** Échelle d'appui commune à tout ce qui se presse. */
export const pressScale = 0.97;

/** Délai de cascade du i-ème élément, plafonné. */
export const staggerDelay = (i: number) => Math.min(i, stagger.max - 1) * stagger.step;
