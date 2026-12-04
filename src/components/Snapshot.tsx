/**
 * Affichage d'un instantané (galerie, historique, comparaison).
 * Les couleurs et polices mesurées sont posées par JavaScript (CSSOM) : la
 * CSP du site refuse les attributs style dans le HTML prérendu.
 */
import type { Snapshot } from "@/lib/snapshot";

/** Ref qui applique des propriétés CSS à l'élément, côté navigateur. */
export const cssRef = (props: Record<string, string>) => (el: HTMLElement | null) => {
  if (el) for (const [k, v] of Object.entries(props)) el.style.setProperty(k, v);
};

export const Swatch = ({ hex, className = "" }: { hex: string; className?: string }) => <span className={`snap-swatch ${className}`} ref={cssRef({ background: hex })} />;

/** Bande de couleurs : chaque rôle avec son code. */
export const ColorStrip = ({ s }: { s: Snapshot }) => (
  <ul className="snap-strip">
    {Object.entries(s.colors).map(([role, hex]) => (
      <li key={role}>
        <Swatch hex={hex} className="h-16 w-full sm:h-20" />
        <span className="mt-2 block truncate text-xs font-display font-semibold">{role}</span>
        <span className="block font-kz-mono text-kz-label text-kz-muted">{hex}</span>
      </li>
    ))}
  </ul>
);

/** Plus grand style de titre mesuré, rendu avec la police du site si elle est installée. */
export const TypeSpecimen = ({ s, text }: { s: Snapshot; text: string }) => {
  const [name, t] = Object.entries(s.typography)[0] ?? [];
  if (!t) return null;
  return (
    <div>
      <p className="font-kz-mono text-kz-label text-kz-muted">
        {name} · {t.fontFamily} · {t.fontSize} / {t.fontWeight}
      </p>
      <p
        className="mt-1 truncate text-foreground"
        ref={cssRef({ "font-family": `"${t.fontFamily}", system-ui, sans-serif`, "font-size": `min(${t.fontSize}, 44px)`, "font-weight": String(t.fontWeight), "letter-spacing": t.letterSpacing, "line-height": "1.15" })}
      >
        {text}
      </p>
    </div>
  );
};
