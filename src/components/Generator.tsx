/**
 * Formulaire d'analyse + résultat : nuancier, échelle typographique, contrastes
 * et fichiers à copier ou télécharger.
 */
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Check, Copy, Download, Loader2 } from "lucide-react";
import type { ExtractResult, GeneratedFiles } from "@/engine/types";
import { extractLocally } from "@/lib/local-extract";
import { KzButton, KzEyebrow } from "./kz";

type State = { status: "idle" } | { status: "loading"; url: string; local?: boolean } | { status: "error"; message: string } | { status: "done"; result: ExtractResult };

const FILE_LABELS: Record<keyof GeneratedFiles, string> = {
  "DESIGN.md": "DESIGN.md",
  "tokens.css": "Variables CSS",
  "tailwind.theme.js": "Thème Tailwind",
  "tokens.json": "Jetons DTCG",
  "DESIGN-SYSTEM.md": "Contexte Replica",
};

const EXAMPLES = ["stripe.com", "linear.app", "www.kayzen-lyon.com", "vercel.com"];

const download = (name: string, content: string) => {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};

/** Secondes écoulées pendant une analyse, pour montrer qu'elle avance. */
const useElapsed = (running: boolean) => {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    setSeconds(0);
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  return seconds;
};

const fileName = (host: string, file: keyof GeneratedFiles) => (file === "DESIGN.md" ? `DESIGN-${host}.md` : file);

export const Generator = () => {
  const [url, setUrl] = useState("");
  const [state, setState] = useState<State>({ status: "idle" });
  const inputId = useId();
  const resultRef = useRef<HTMLDivElement>(null);

  const run = async (target: string) => {
    setState({ status: "loading", url: target });
    try {
      const res = await fetch("/api/extract", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ url: target }),
      });
      const data = (await res.json().catch(() => ({ error: "Réponse illisible du serveur." }))) as ExtractResult & { error?: string; fallback?: string };
      if (data.fallback === "local") {
        setState({ status: "loading", url: target, local: true });
        setState({ status: "done", result: await extractLocally(target) });
        requestAnimationFrame(() => resultRef.current?.focus());
        return;
      }
      if (!res.ok || data.error) throw new Error(data.error ?? `Le service n'a pas pu analyser cette page (code ${res.status}). Réessayez dans un instant.`);
      setState({ status: "done", result: data });
      requestAnimationFrame(() => resultRef.current?.focus());
    } catch (err) {
      setState({ status: "error", message: err instanceof Error ? err.message : "Analyse impossible." });
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (url.trim()) void run(url.trim());
    else setState({ status: "error", message: "Saisissez l'adresse d'une page publique, par exemple https://www.exemple.fr." });
  };

  const loading = state.status === "loading";
  const elapsed = useElapsed(loading);

  return (
    <div className="grid gap-6">
      <form onSubmit={onSubmit} className="grid gap-3" noValidate>
        <label htmlFor={inputId} className="font-kz-mono text-kz-label text-kz-muted">
          Adresse du site à analyser
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id={inputId}
            type="text"
            inputMode="url"
            autoComplete="url"
            spellCheck={false}
            placeholder="https://www.exemple.fr"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            aria-describedby={state.status === "error" ? `${inputId}-error ${inputId}-help` : `${inputId}-help`}
            aria-invalid={state.status === "error" ? true : undefined}
            className="h-14 flex-1 rounded-full border border-input bg-background px-6 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          />
          <KzButton type="submit" disabled={loading} aria-busy={loading}>
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Mesure en cours…
              </>
            ) : (
              "Générer le DESIGN.md"
            )}
          </KzButton>
        </div>
        <p id={`${inputId}-help`} className="text-sm text-kz-muted">
          Exemples :{" "}
          {EXAMPLES.map((ex, i) => (
            <span key={ex}>
              <button
                type="button"
                className="kz-focusable underline decoration-kz-line-strong underline-offset-4 hover:decoration-kz-accent"
                onClick={() => {
                  setUrl(ex);
                  void run(ex);
                }}
                disabled={loading}
              >
                {ex}
              </button>
              {i < EXAMPLES.length - 1 ? ", " : ""}
            </span>
          ))}
          . Une page publique, mesurée à 4 largeurs d'écran. Comptez 15 à 40 secondes.
        </p>
      </form>

      <div aria-live="polite" className="min-h-[1px]">
        {state.status === "loading" && (
          <p className="font-kz-mono text-kz-label text-kz-muted">
            {state.local
              ? `Navigateur distant indisponible : mesure de ${state.url} dans votre navigateur, sans les scripts du site…`
              : `Ouverture de ${state.url} dans un navigateur, défilement, lecture des styles calculés…`}{" "}
            <span aria-hidden="true">{elapsed} s</span>
          </p>
        )}
        {state.status === "error" && (
          <p id={`${inputId}-error`} role="alert" className="rounded-kz-md border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive">
            {state.message}
          </p>
        )}
      </div>

      {state.status === "done" && (
        <div ref={resultRef} tabIndex={-1} className="outline-none">
          <Result result={state.result} />
        </div>
      )}
    </div>
  );
};

const Result = ({ result }: { result: ExtractResult }) => {
  const { tokens, files } = result;
  const [tab, setTab] = useState<keyof GeneratedFiles>("DESIGN.md");
  const [copied, setCopied] = useState<"idle" | "ok" | "failed">("idle");
  const host = tokens.name;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(files[tab]);
      setCopied("ok");
    } catch {
      setCopied("failed");
    }
    setTimeout(() => setCopied("idle"), 2400);
  };

  return (
    <section aria-labelledby="result-title" className="grid gap-8 rounded-[24px] border border-border bg-card p-5 sm:p-8 shadow-e4">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <KzEyebrow>
            Résultat{result.cached ? " · servi depuis le cache" : ""}
            {tokens.source.engine.includes("local") ? " · mesuré dans votre navigateur" : ""} · {tokens.source.extractedAt}
          </KzEyebrow>
          <h3 id="result-title" className="mt-3 font-kz-display text-kz-title">
            {host}
          </h3>
          <p className="mt-1 text-sm text-kz-muted">
            {Object.keys(tokens.colors).length} couleurs · {Object.keys(tokens.typography).length} styles de texte · {Object.keys(tokens.components).length} composants
          </p>
        </div>
        <KzButton onClick={() => download(fileName(host, "DESIGN.md"), files["DESIGN.md"])}>
          <Download className="h-4 w-4" aria-hidden="true" /> Télécharger le DESIGN.md
        </KzButton>
      </header>

      <div>
        <h4 className="font-kz-mono text-kz-label text-kz-muted mb-3">Couleurs</h4>
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {Object.entries(tokens.colors).map(([name, hex]) => (
            <li key={name} className="overflow-hidden rounded-xl border border-border">
              <div className="h-16" style={{ background: hex }} />
              <div className="px-3 py-2">
                <p className="text-sm font-display font-semibold">{name}</p>
                <p className="font-kz-mono text-kz-label text-kz-muted">{hex}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h4 className="font-kz-mono text-kz-label text-kz-muted mb-3">Typographie</h4>
          <ul className="grid gap-3">
            {Object.entries(tokens.typography)
              .slice(0, 7)
              .map(([name, t]) => (
                <li key={name} className="border-b border-border pb-3">
                  <p className="font-kz-mono text-kz-label text-kz-muted">
                    {name} · {t.fontSize} / {t.fontWeight}
                  </p>
                  <p
                    className="truncate text-foreground"
                    style={{
                      fontFamily: `"${t.fontFamily}", system-ui, sans-serif`,
                      fontSize: `min(${t.fontSize}, 40px)`,
                      fontWeight: t.fontWeight,
                      letterSpacing: t.letterSpacing,
                      textTransform: (t.textTransform as "uppercase") ?? "none",
                      lineHeight: 1.2,
                    }}
                  >
                    {t.fontFamily}
                  </p>
                </li>
              ))}
          </ul>
        </div>
        <div>
          <h4 className="font-kz-mono text-kz-label text-kz-muted mb-3">Contrastes WCAG</h4>
          <table className="w-full text-sm">
            <caption className="sr-only">Rapports de contraste des couleurs mesurées</caption>
            <thead>
              <tr className="text-left text-kz-muted">
                <th scope="col" className="py-2 font-normal">Paire</th>
                <th scope="col" className="py-2 font-normal">Rapport</th>
                <th scope="col" className="py-2 font-normal">AA</th>
              </tr>
            </thead>
            <tbody>
              {tokens.contrast.map((c) => (
                <tr key={c.label} className="border-t border-border">
                  <td className="py-2">{c.label}</td>
                  <td className="py-2 font-kz-mono">{c.ratio}:1</td>
                  <td className="py-2">{c.aa ? "Réussi" : c.aaLarge ? "Gros texte seul" : "Échec"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <div role="tablist" aria-label="Fichiers générés" className="flex flex-wrap gap-2">
          {(Object.keys(files) as (keyof GeneratedFiles)[]).map((f) => (
            <button
              key={f}
              role="tab"
              type="button"
              id={`tab-${f}`}
              aria-selected={tab === f}
              aria-controls="file-panel"
              onClick={() => setTab(f)}
              className={`h-10 rounded-full px-4 text-sm font-display font-semibold transition-colors duration-150 border ${
                tab === f ? "bg-primary text-primary-foreground border-primary" : "border-border text-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {FILE_LABELS[f]}
            </button>
          ))}
        </div>
        <div id="file-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-4 overflow-hidden rounded-xl kz-surface-ink">
          <div className="flex items-center justify-between gap-2 px-4 py-2 border-b border-white/10">
            <span className="font-kz-mono text-kz-label text-white/70">{fileName(host, tab)}</span>
            <div className="flex gap-2">
              <button type="button" onClick={copy} className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 text-xs font-display font-semibold text-white hover:bg-white/20">
                {copied === "ok" ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                <span aria-live="polite">{copied === "ok" ? "Copié" : copied === "failed" ? "Copie refusée : utilisez Télécharger" : "Copier"}</span>
              </button>
              <button
                type="button"
                onClick={() => download(fileName(host, tab), files[tab])}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 text-xs font-display font-semibold text-white hover:bg-white/20"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" /> Télécharger
              </button>
            </div>
          </div>
          <pre className="max-h-[520px] overflow-auto p-4 text-xs leading-relaxed text-white/90 font-kz-mono" tabIndex={0}>
            <code>{files[tab]}</code>
          </pre>
        </div>
      </div>

      {tokens.gaps.length > 0 && (
        <div>
          <h4 className="font-kz-mono text-kz-label text-kz-muted mb-3">Limites de cette mesure</h4>
          <ul className="grid gap-1 text-sm text-kz-muted list-disc pl-5">
            {tokens.gaps.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
};
