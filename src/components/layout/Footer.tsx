/** Pied de page, aux proportions de kayzen-lyon.com (Footer). */
import { Mail, Phone } from "lucide-react";
import { useI18n, useHref } from "@/i18n";
import { EDITOR, REPO_URL } from "@/lib/site";
import { GithubIcon } from "../GithubIcon";
import { Brand } from "./Header";

type L = { label: string; href: string; external?: boolean; fr?: boolean };

export const Footer = () => {
  const { t, locale } = useI18n();
  const href = useHref();
  const f = t.footer;
  const groups: { title: string; links: L[] }[] = [
    {
      title: f.groups.tool,
      links: [
        { label: f.links.generate, href: href("/#generer") },
        { label: f.links.formats, href: href("/formats") },
        { label: f.links.gallery, href: href("/galerie") },
        { label: f.links.compare, href: href("/comparatif") },
        { label: f.links.method, href: href("/methode") },
      ],
    },
    {
      title: f.groups.resources,
      links: [
        { label: f.links.api, href: href("/api") },
        { label: f.links.faq, href: href("/faq") },
        { label: f.links.oss, href: href("/open-source") },
        { label: f.links.changelog, href: `${REPO_URL}/blob/main/CHANGELOG.md`, external: true },
        { label: f.links.issues, href: `${REPO_URL}/issues`, external: true },
        { label: f.links.spec, href: "https://github.com/google-labs-code/design.md", external: true },
      ],
    },
    {
      title: f.groups.info,
      links: [
        // Textes légaux en français seulement : lien vers la version qui fait foi.
        { label: f.links.legal, href: "/mentions-legales", fr: true },
        { label: f.links.privacy, href: "/confidentialite", fr: true },
        { label: f.links.agency, href: EDITOR.website, external: true },
      ],
    },
  ];

  return (
    <footer className="spot-dark kz-surface-ink">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a href={href("/")} className="mb-6 flex items-center gap-2" aria-label={t.common.home}>
              <Brand inverse />
            </a>
            <p className="mb-6 max-w-xs text-sm leading-relaxed text-white/70">{f.about}</p>
            <div className="space-y-3 text-sm text-white/70">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-kz-accent" aria-hidden="true" />
                <a href={`mailto:${EDITOR.email}`} className="transition-colors hover:text-white">
                  {EDITOR.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-kz-accent" aria-hidden="true" />
                <a href={EDITOR.phoneHref} className="transition-colors hover:text-white">
                  {EDITOR.phone}
                </a>
              </div>
            </div>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.nav.github}${t.common.newTab}`}
              className="mt-6 flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white/75 transition-[transform,background-color,color] duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-white"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
          </div>
          {groups.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <p className="mb-4 font-kz-mono text-kz-label text-kz-accent">{g.title}</p>
              <ul className="space-y-1">
                {g.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      {...(l.fr ? { hrefLang: "fr" } : {})}
                      className="flex min-h-[44px] items-center text-sm text-white/80 transition-colors duration-150 hover:text-white"
                    >
                      <span className="link-grow">{l.label}</span>
                      {l.external && <span className="sr-only">{t.common.newTab}</span>}
                    </a>
                  </li>
                ))}
              </ul>
              {g.title === f.groups.info && t.legal.onlyFr && <p className="mt-2 max-w-[28ch] text-xs text-white/60">{t.legal.onlyFr}</p>}
            </nav>
          ))}
        </div>
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/60 md:flex-row">
          <p>{f.rights(2026)}</p>
          <p lang={locale.hreflang}>{f.independent}</p>
        </div>
      </div>
    </footer>
  );
};
