/**
 * Illustrations des onglets du méga-menu : SVG dessinés pour ce site, aux
 * couleurs du système Kayzen (pas d'image externe, pas d'emoji). Les
 * mouvements sont décrits dans site.css (`.mm-art`) et s'arrêtent quand
 * l'animation est réduite.
 */
type Kind = "tool" | "formats" | "resources" | "community";

const Tool = () => (
  <svg viewBox="0 0 240 150" className="mm-art" data-kind="tool" aria-hidden="true">
    <rect x="12" y="14" width="150" height="112" rx="10" className="mm-frame" />
    <rect x="12" y="14" width="150" height="20" rx="10" className="mm-bar" />
    <circle cx="26" cy="24" r="3" className="mm-dot" />
    <circle cx="36" cy="24" r="3" className="mm-dot" />
    <rect x="48" y="20" width="96" height="8" rx="4" className="mm-url" />
    <rect x="26" y="48" width="70" height="10" rx="3" className="mm-block" />
    <rect x="26" y="64" width="110" height="6" rx="3" className="mm-line" />
    <rect x="26" y="76" width="92" height="6" rx="3" className="mm-line" />
    <rect x="26" y="94" width="44" height="16" rx="8" className="mm-accent" />
    <rect x="12" y="34" width="2" height="92" className="mm-scan" />
    <g className="mm-doc">
      <rect x="176" y="40" width="52" height="68" rx="6" className="mm-paper" />
      <rect x="184" y="52" width="26" height="4" rx="2" className="mm-accent" />
      <rect x="184" y="62" width="36" height="3" rx="1.5" className="mm-line" />
      <rect x="184" y="70" width="30" height="3" rx="1.5" className="mm-line" />
      <rect x="184" y="78" width="34" height="3" rx="1.5" className="mm-line" />
      <rect x="184" y="90" width="10" height="10" rx="2" className="mm-swatch" />
      <rect x="198" y="90" width="10" height="10" rx="2" className="mm-swatch2" />
    </g>
    <path d="M164 74h10" className="mm-arrow" />
  </svg>
);

const Formats = () => (
  <svg viewBox="0 0 240 150" className="mm-art" data-kind="formats" aria-hidden="true">
    {["md", "css", "tw", "json", "rep"].map((label, i) => (
      <g key={label} className="mm-card">
        <rect x={24 + i * 38} y={30 + (i % 2) * 10} width="52" height="72" rx="7" className={i === 0 ? "mm-paper mm-hot" : "mm-paper"} />
        <rect x={32 + i * 38} y={42 + (i % 2) * 10} width="20" height="4" rx="2" className={i === 0 ? "mm-accent" : "mm-line"} />
        <rect x={32 + i * 38} y={52 + (i % 2) * 10} width="34" height="3" rx="1.5" className="mm-line" />
        <rect x={32 + i * 38} y={60 + (i % 2) * 10} width="28" height="3" rx="1.5" className="mm-line" />
        <text x={32 + i * 38} y={94 + (i % 2) * 10} className="mm-label">
          .{label}
        </text>
      </g>
    ))}
  </svg>
);

const Resources = () => (
  <svg viewBox="0 0 240 150" className="mm-art" data-kind="resources" aria-hidden="true">
    <rect x="16" y="18" width="208" height="114" rx="10" className="mm-term" />
    <circle cx="30" cy="30" r="3" className="mm-dot" />
    <circle cx="40" cy="30" r="3" className="mm-dot" />
    <circle cx="50" cy="30" r="3" className="mm-dot" />
    <text x="28" y="58" className="mm-code">
      <tspan className="mm-prompt">$</tspan> curl /api/design.md
    </text>
    <text x="28" y="78" className="mm-code mm-out">
      ---
    </text>
    <text x="28" y="94" className="mm-code mm-out">
      colors: primary: "#B7481F"
    </text>
    <text x="28" y="110" className="mm-code mm-out">
      ---
    </text>
    <rect x="58" y="114" width="7" height="12" className="mm-cursor" />
  </svg>
);

const Community = () => (
  <svg viewBox="0 0 240 150" className="mm-art" data-kind="community" aria-hidden="true">
    <path d="M30 110H210" className="mm-branch" />
    <path d="M70 110C90 110 90 60 120 60H170C190 60 190 110 210 110" className="mm-branch mm-feature" />
    {[30, 70, 210].map((x) => (
      <circle key={x} cx={x} cy="110" r="7" className="mm-commit" />
    ))}
    {[120, 170].map((x) => (
      <circle key={x} cx={x} cy="60" r="7" className="mm-commit mm-commit-hot" />
    ))}
    <text x="104" y="40" className="mm-label">
      MIT
    </text>
  </svg>
);

export const MegaArt = ({ kind }: { kind: Kind }) =>
  kind === "tool" ? <Tool /> : kind === "formats" ? <Formats /> : kind === "resources" ? <Resources /> : <Community />;
