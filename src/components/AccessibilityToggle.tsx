/**
 * Panneau d'accessibilité, repris de kayzen-lyon.com (AccessibilityToggle) :
 * taille du texte, contraste renforcé, police très lisible, plus deux
 * réglages utiles à un outil plein d'animations : réduire les animations et
 * souligner les liens. Les réglages sont appliqués avant le premier rendu par
 * /theme-init.js ; ils ne sont écrits sur l'appareil qu'au premier changement.
 */
import { useEffect, useRef, useState } from "react";
import { Accessibility, Eye, Link2, Pause, Type, ZoomIn, ZoomOut } from "lucide-react";
import { useT } from "@/i18n";

type Settings = { fontSize: number; highContrast: boolean; readableFont: boolean; reduceMotion: boolean; underlineLinks: boolean };
const KEY = "kz-a11y";
const DEFAULTS: Settings = { fontSize: 0, highContrast: false, readableFont: false, reduceMotion: false, underlineLinks: false };
const SIZES = ["100%", "112.5%", "125%"];
const CLASSES: [keyof Settings, string][] = [
  ["highContrast", "high-contrast"],
  ["readableFont", "dyslexic-font"],
  ["reduceMotion", "reduce-motion"],
  ["underlineLinks", "underline-links"],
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
    { key: "underlineLinks", label: t.underlineLinks, Icon: Link2 },
  ];

  return (
    <div ref={rootRef} className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] left-[max(1rem,env(safe-area-inset-left))] z-50 md:bottom-6 md:left-6">
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white shadow-e2 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:bg-white dark:text-navy"
        aria-label={t.open}
        aria-expanded={open}
        aria-controls="a11y-panel"
      >
        <Accessibility className="h-6 w-6" aria-hidden="true" />
      </button>

      {open && (
        <div id="a11y-panel" role="group" aria-label={t.title} className="absolute bottom-16 left-0 w-72 space-y-4 rounded-2xl border border-border bg-card p-5 shadow-e4 css-scale-in">
          <p className="font-display text-sm font-bold">{t.title}</p>
          <div className="space-y-2">
            <p id="a11y-size" className="font-kz-mono text-kz-label text-muted-foreground">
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
          {toggles.map(({ key, label, Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => update({ ...s, [key]: !s[key] })}
              aria-pressed={s[key]}
              className={`flex min-h-11 w-full items-center gap-3 rounded-xl border p-3 text-sm font-semibold transition-colors ${s[key] ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-muted"}`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span className="flex-1 text-left">{label}</span>
              <span className={`h-5 w-9 rounded-full p-0.5 transition-colors ${s[key] ? "bg-primary" : "bg-muted-foreground/30"}`} aria-hidden="true">
                <span className={`block h-4 w-4 rounded-full bg-white transition-transform ${s[key] ? "translate-x-4" : ""}`} />
              </span>
            </button>
          ))}
          <button type="button" onClick={() => update(DEFAULTS)} className="min-h-11 w-full text-center text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground">
            {t.reset}
          </button>
        </div>
      )}
    </div>
  );
};
