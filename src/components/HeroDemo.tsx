/**
 * Animation du héro : une page s'ouvre, une ligne de mesure la balaie, les
 * valeurs lues s'épinglent sur les éléments, puis le DESIGN.md s'écrit.
 * Une seule fois (4,6 s), puis un bouton la rejoue. Tout est en CSS
 * (site.css, `.hd-*`) : l'état final est l'état par défaut, donc sans JS,
 * au prérendu et en mouvement réduit, l'image est complète et immobile.
 */
import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { useT } from "@/i18n";

const DOC = [
  ["colors:", ""],
  ["  primary:", ' "#B7481F"'],
  ["  ink:", ' "#0D1621"'],
  ["typography:", ""],
  ["  display:", " Outfit 800"],
  ["rounded:", ""],
  ["  full:", " 9999px"],
  ["spacing:", ""],
  ["  unit:", " 8px"],
];

export const HeroDemo = () => {
  const h = useT().hero;
  const [run, setRun] = useState(0);
  return (
    <figure className="hd" data-run={run}>
      <figcaption className="sr-only">{h.demo.label}</figcaption>
      <div className="hd-scene" key={run} aria-hidden="true">
        <div className="hd-browser">
          <div className="hd-bar">
            <i />
            <i />
            <i />
            <span className="hd-url">https://www.example.com</span>
          </div>
          <div className="hd-page">
            <div className="hd-nav">
              <b className="hd-logo" />
              <span />
              <span />
              <span />
            </div>
            <div className="hd-title" />
            <div className="hd-title hd-title-2" />
            <div className="hd-text" />
            <div className="hd-text hd-text-2" />
            <div className="hd-cta">
              <b className="hd-btn" />
              <b className="hd-btn-ghost" />
            </div>
            <div className="hd-cards">
              <span />
              <span />
              <span />
            </div>
            <span className="hd-scan" />
            <span className="hd-note" data-n="0">
              {h.demo.notes[0]}
            </span>
            <span className="hd-note" data-n="1">
              <i className="hd-dot" />
              {h.demo.notes[1]}
            </span>
            <span className="hd-note" data-n="2">
              {h.demo.notes[2]}
            </span>
            <span className="hd-note" data-n="3">
              {h.demo.notes[3]}
            </span>
          </div>
        </div>
        <div className="hd-doc">
          <div className="hd-doc-bar">DESIGN.md</div>
          <pre className="hd-code">
            <span className="hd-line hd-dim" data-l="0">
              ---
            </span>
            {DOC.map(([k, v], i) => (
              <span key={k + i} className="hd-line" data-l={i + 1}>
                <span className="hd-key">{k}</span>
                <span className="hd-val">{v}</span>
              </span>
            ))}
            <span className="hd-line hd-dim" data-l="10">
              ---
            </span>
          </pre>
        </div>
      </div>
      <div className="hd-foot">
        <ol className="hd-steps" aria-hidden="true" key={run}>
          {h.demo.steps.map((s, i) => (
            <li key={s} data-s={i}>
              <span>{String(i + 1).padStart(2, "0")}</span> {s}
            </li>
          ))}
        </ol>
        <button type="button" className="hd-replay" onClick={() => setRun((n) => n + 1)}>
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          {h.replay}
        </button>
      </div>
    </figure>
  );
};
