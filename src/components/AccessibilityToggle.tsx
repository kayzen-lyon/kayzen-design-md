/**
 * Panneau d'accessibilité, repris de kayzen-lyon.com (AccessibilityToggle) :
 * taille du texte, contraste renforcé, police très lisible, noir pur (OLED,
 * en thème sombre), plus « réduire les animations », utile à un outil plein
 * d'animations. Les réglages sont appliqués avant le premier rendu par
 * /theme-init.js ; ils ne sont écrits sur l'appareil qu'au premier changement.
 */
import { useEffect, useRef, useState } from "react";
import { Accessibility, Eye, Moon, Pause, Type, ZoomIn, ZoomOut } from "lucide-react";
import { useT } from "@/i18n";

type Settings = { fontSize: number; highContrast: boolean; readableFont: boolean; reduceMotion: boolean; oled: boolean };
const KEY = "kz-a11y";
const DEFAULTS: Settings = { fontSize: 0, highContrast: false, readableFont: false, reduceMotion: false, oled: false };
const SIZES = ["100%", "112.5%", "125%"];
const CLASSES: [keyof Settings, string][] = [
  ["highContrast", "high-contrast"],
  ["readableFont", "dyslexic-font"],
  ["reduceMotion", "reduce-motion"],
  ["oled", "oled"],
];

const read = (): Settings => {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
  } catch {
    return DEFAULTS;
  }
};

const apply = (s: Settings) => {
  const root = document.documentElement;
  root.style.fontSize = SIZES[s.fontSize] ?? "100%";
  for (const [k, cls] of CLASSES) root.classList.toggle(cls, Boolean(s[k]));
};

export const AccessibilityToggle = () => {
  const t = useT().a11y;
  const [open, setOpen] = useState(false);
  const [s, setS] = useState<Settings>(DEFAULTS);
  const rootRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setS(read()), []);

  const update = (next: Settings) => {
    setS(next);
    apply(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* stockage indisponible : réglages valables pour la page */
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  const toggles: { key: Exclude<keyof Settings, "fontSize">; label: string; Icon: typeof Eye }[] = [
    { key: "highContrast", label: t.highContrast, Icon: Eye },
    { key: "readableFont", label: t.readableFont, Icon: Type },
    { key: "reduceMotion", label: t.reduceMotion, Icon: Pause },
    { key: "oled", label: t.oled, Icon: Moon },
  ];
  // Le noir pur n'a de sens qu'en thème sombre : lu à l'ouverture du panneau.
  const dark = open && document.documentElement.classList.contains("dark");

  return (
    <div ref={rootRef} className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] left-[max(1rem,env(safe-area-inset-left))] z-50 md:bottom-6 md:left-6">
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-e2 transition-colors hover:bg-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        aria-label={t.open}
        aria-expanded={open}
        aria-controls="a11y-panel"
      >
        <Accessibility className="h-5 w-5" aria-hidden="true" />
      </button>

      {open && (
        <div id="a11y-panel" role="group" aria-label={t.title} className="absolute bottom-14 left-0 w-64 space-y-4 rounded-2xl border border-border bg-card p-5 shadow-e4 css-scale-in">
          <h2 className="sr-only">{t.title}</h2>
          <p className="font-display text-sm font-bold" aria-hidden="true">{t.title}</p>
          <div className="space-y-2">
            <p id="a11y-size" className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {t.textSize}
            </p>
            <div className="flex items-center gap-2" role="group" aria-labelledby="a11y-size">
              <button type="button" onClick={() => update({ ...s, fontSize: Math.max(0, s.fontSize - 1) })} disabled={s.fontSize === 0} className="flex h-11 w-11 items-center justify-center rounded-xl border border-border hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40" aria-label={t.decrease}>
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="flex-1 text-center text-sm font-semibold" aria-live="polite">
                {t.sizes[s.fontSize]}
              </p>
              <button type="button" onClick={() => update({ ...s, fontSize: Math.min(2, s.fontSize + 1) })} disabled={s.fontSize === 2} className="flex h-11 w-11 items-center justify-center rounded-xl border border-border hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40" aria-label={t.increase}>
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          {toggles.map(({ key, label, Icon }) => {
            const off = key === "oled" && !dark;
            return (
              <button
                key={key}
                type="button"
                onClick={() => update({ ...s, [key]: !s[key] })}
                aria-pressed={s[key]}
                disabled={off}
                aria-describedby={off ? "a11y-oled-hint" : undefined}
                className={`flex min-h-11 w-full items-center gap-3 rounded-xl border p-3 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${s[key] && !off ? "border-primary bg-primary/10 text-primary" : "border-border enabled:hover:bg-muted"}`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="text-left">
                  {label}
                  {off && (
                    <span id="a11y-oled-hint" className="block text-xs font-normal text-muted-foreground">
                      {t.oledHint}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
          <button type="button" onClick={() => update(DEFAULTS)} className="min-h-11 w-full text-center text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground">
            {t.reset}
          </button>
        </div>
      )}
    </div>
  );
};
