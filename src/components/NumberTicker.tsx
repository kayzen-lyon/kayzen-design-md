/**
 * Compteur qui monte jusqu'à sa valeur quand il entre à l'écran (technique de
 * Magic UI, réécrite sans dépendance). Le HTML prérendu porte déjà la valeur
 * finale ; le texte n'est touché que si le mouvement est autorisé.
 */
import { useEffect, useRef } from "react";

export const NumberTicker = ({ value, suffix = "", locale }: { value: number; suffix?: string; locale: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("reduce-motion");
    if (!el || reduce || value === 0) return;
    const fmt = new Intl.NumberFormat(locale);
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1200);
          const eased = p === 1 ? 1 : 1 - 2 ** (-10 * p);
          el.textContent = fmt.format(Math.round(value * eased)) + suffix;
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        el.textContent = fmt.format(0) + suffix;
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, suffix, locale]);
  return (
    <span ref={ref} className="tabular-nums">
      {new Intl.NumberFormat(locale).format(value)}
      {suffix}
    </span>
  );
};
