/**
 * Ossature du site : bandeau haut, en-tête et pied de page, aux classes et
 * proportions de kayzen-lyon.com (TopBanner, Header, Footer).
 */
import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, Mail, Menu, Moon, Phone, Sun, X } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { EDITOR, REPO_URL } from "@/lib/site";
import { GithubIcon } from "./GithubIcon";

const NAV = [
  { label: "Générer", href: "/#generer" },
  { label: "Formats", href: "/#formats" },
  { label: "Méthode", href: "/#methode" },
  { label: "Open source", href: "/#open-source" },
  { label: "FAQ", href: "/#faq" },
];

const TopBanner = () => (
  <aside
    className="kz-surface-ink fixed inset-x-0 top-0 z-[60] h-[var(--topbanner-h)] flex items-center overflow-hidden max-[359.98px]:hidden"
    aria-label="Annonce"
  >
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 flex items-center justify-center gap-3 text-xs md:text-sm">
      <span className="text-white/85 truncate">
        <span className="hidden sm:inline">Outil gratuit et open source (MIT), sans compte ni crédits</span>
        <span className="sm:hidden">Gratuit, open source, sans compte</span>
      </span>
      <a
        href={REPO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 font-display font-bold text-kz-accent hover:text-white transition-colors whitespace-nowrap underline underline-offset-4 decoration-kz-line-strong hover:decoration-white"
      >
        Voir le code
        <ArrowRight className="w-3 h-3" aria-hidden="true" />
        <span className="sr-only"> (nouvel onglet)</span>
      </a>
    </div>
  </aside>
);

const Brand = ({ inverse = false }: { inverse?: boolean }) => (
  <>
    <img src="/kayzen-logo.webp" alt="" className="h-11 w-11 shrink-0" width={44} height={44} loading="eager" decoding="sync" />
    <span className={`text-lg sm:text-xl font-display font-bold tracking-tight uppercase ${inverse ? "text-white" : "text-navy"}`}>
      KAYZEN <span className={inverse ? "text-kz-accent" : "text-primary"}>DESIGN.MD</span>
    </span>
  </>
);

const Header = () => {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      data-scrolled={scrolled ? "true" : undefined}
      className="site-chrome kz-tone-base fixed z-50 w-full"
      style={{ top: "var(--topbanner-h)" }}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6" style={{ height: "var(--header-h)" }} aria-label="Navigation principale">
        <a href="/" className="relative z-50 flex items-center gap-2.5" aria-label="Kayzen DESIGN.md, accueil">
          <Brand />
        </a>

        <div className="hidden items-center gap-6 lg:flex">
          {NAV.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="py-2 text-sm font-display font-semibold whitespace-nowrap transition-colors duration-150 border-b-2 text-foreground hover:text-primary border-transparent"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/#generer"
            className="group flex h-11 items-center justify-center gap-1.5 rounded-full bg-primary px-5 text-sm font-display font-bold text-primary-foreground transition-colors duration-150 hover:bg-primary/90"
          >
            Générer mon fichier
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>

        <div className="relative z-50 flex items-center gap-2">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
            aria-label="Code source sur GitHub (nouvel onglet)"
          >
            <GithubIcon className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={toggle}
            className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
            aria-label="Thème sombre"
            aria-pressed={theme === "dark"}
          >
            {theme === "dark" ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors duration-150 hover:bg-muted lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="mobile-menu-panel"
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu-panel" className="kz-surface-base lg:hidden border-t border-border px-4 pb-8 pt-4 h-[calc(100dvh-var(--topbanner-h)-var(--header-h))] overflow-y-auto">
          <ul className="grid gap-1">
            {NAV.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="flex min-h-[48px] items-center text-lg font-display font-semibold text-foreground hover:text-primary">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/#generer"
            onClick={() => setOpen(false)}
            className="mt-6 flex h-12 items-center justify-center gap-1.5 rounded-full bg-primary px-5 text-sm font-display font-bold text-primary-foreground"
          >
            Générer mon fichier
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </header>
  );
};

const FOOTER_LINKS = [
  {
    title: "Outil",
    links: [
      { label: "Générer un DESIGN.md", href: "/#generer" },
      { label: "Formats exportés", href: "/#formats" },
      { label: "Méthode de mesure", href: "/#methode" },
      { label: "Questions fréquentes", href: "/#faq" },
    ],
  },
  {
    title: "Open source",
    links: [
      { label: "Code source (MIT)", href: REPO_URL, external: true },
      { label: "Signaler un problème", href: `${REPO_URL}/issues`, external: true },
      { label: "API pour agents", href: "/#api" },
      { label: "Format DESIGN.md (Google)", href: "https://github.com/google-labs-code/design.md", external: true },
    ],
  },
  {
    title: "Informations",
    links: [
      { label: "Mentions légales", href: "/mentions-legales" },
      { label: "Confidentialité", href: "/confidentialite" },
      { label: "Kayzen Web, agence à Lyon", href: EDITOR.website, external: true },
    ],
  },
];

const Footer = () => (
  <footer className="spot-dark kz-surface-ink">
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2">
          <a href="/" className="group flex items-center gap-2 mb-6" aria-label="Kayzen DESIGN.md, accueil">
            <Brand inverse />
          </a>
          <p className="text-sm text-white/70 max-w-xs leading-relaxed mb-6">
            Mesurez le design system de n'importe quel site public et obtenez un fichier DESIGN.md prêt pour vos agents IA. Gratuit, sans compte, sous licence MIT.
          </p>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm text-white/70">
              <Mail className="w-4 h-4 shrink-0 text-kz-accent" aria-hidden="true" />
              <a href={`mailto:${EDITOR.email}`} className="hover:text-white transition-colors">
                {EDITOR.email}
              </a>
            </div>
            <div className="flex items-center gap-3 text-sm text-white/70">
              <Phone className="w-4 h-4 shrink-0 text-kz-accent" aria-hidden="true" />
              <a href={EDITOR.phoneHref} className="hover:text-white transition-colors">
                {EDITOR.phone}
              </a>
            </div>
          </div>
          <div className="flex items-center gap-3 mt-6">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (nouvel onglet)"
              className="flex items-center justify-center w-11 h-11 rounded-xl bg-white/10 hover:bg-primary hover:text-white text-white/75 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-10px_hsl(var(--primary)/0.7)] transition-[transform,background-color,color,box-shadow] duration-300 ease-apple"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
        {FOOTER_LINKS.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <p className="font-kz-mono text-kz-label mb-4 text-kz-accent">{group.title}</p>
            <ul className="space-y-3">
              {group.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...("external" in link && link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-center min-h-[44px] text-sm text-white/80 hover:text-white transition-colors duration-150"
                  >
                    <span className="link-grow">{link.label}</span>
                    {"external" in link && link.external && <span className="sr-only"> (nouvel onglet)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row gap-4 justify-between text-xs text-white/60">
        <p>
          © {new Date().getFullYear()} {EDITOR.name}. Code sous licence MIT. Le format DESIGN.md est publié par Google sous licence Apache-2.0.
        </p>
        <p>Projet indépendant, sans lien avec les outils de génération commerciaux.</p>
      </div>
    </div>
  </footer>
);

export const Layout = ({ children }: { children: ReactNode }) => (
  <>
    <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
      Aller au contenu
    </a>
    <TopBanner />
    <Header />
    <main id="contenu" style={{ paddingTop: "calc(var(--topbanner-h) + var(--header-h))" }}>
      {children}
    </main>
    <Footer />
  </>
);
