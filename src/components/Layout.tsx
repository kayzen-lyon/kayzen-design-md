/**
 * Ossature du site : bandeau, en-tête avec méga-menu, pied de page, plus les
 * deux boutons flottants de kayzen-lyon.com (accessibilité, retour en haut).
 */
import { useEffect, type ReactNode } from "react";
import { useT } from "@/i18n";
import { AccessibilityToggle } from "./AccessibilityToggle";
import { ScrollToTop } from "./ScrollToTop";
import { Footer } from "./layout/Footer";
import { Header, TopBanner } from "./layout/Header";

/** Les cartes `.spot-card` suivent le pointeur (variables --mx / --my). */
const useSpotlight = () =>
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>(".spot-card, .spot-dark");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

export const Layout = ({ children }: { children: ReactNode }) => {
  const t = useT();
  useSpotlight();
  return (
    <>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        {t.common.skip}
      </a>
      <TopBanner />
      <Header />
      <main id="contenu" tabIndex={-1} className="pt-[calc(var(--topbanner-h)+var(--header-h))] outline-none">
        {children}
      </main>
      <Footer />
      <AccessibilityToggle />
      <ScrollToTop />
    </>
  );
};
