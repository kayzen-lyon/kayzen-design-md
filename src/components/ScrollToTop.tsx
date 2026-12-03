/**
 * Retour en haut, avec un anneau qui indique la part de la page déjà lue.
 * La progression est écrite dans une variable CSS (`--p`) à chaque image,
 * sans re-rendu React. Le bouton sort de l'ordre de tabulation tant qu'il
 * est invisible, et le défilement respecte la réduction des animations.
 */
import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useT } from "@/i18n";

/* Rayon 21 : circonférence 131,95, reprise dans site.css (.kz-totop-bar). */
const R = 21;

export const ScrollToTop = () => {
  const t = useT().toTop;
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
        ref.current?.style.setProperty("--p", String(p));
        ref.current?.setAttribute("title", t.progress(Math.round(p * 100)));
        setVisible(window.scrollY > 480);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [t]);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("reduce-motion");
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("contenu")?.focus({ preventScroll: true });
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={toTop}
      inert={!visible}
      aria-label={t.label}
      className={`kz-totop fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] right-[max(1rem,env(safe-area-inset-right))] z-40 md:bottom-6 md:right-6 ${visible ? "" : "pointer-events-none translate-y-3 opacity-0"}`}
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="24" cy="24" r={R} className="kz-totop-track" />
        <circle cx="24" cy="24" r={R} className="kz-totop-bar" />
      </svg>
      <ArrowUp className="relative h-5 w-5" aria-hidden="true" />
    </button>
  );
};
