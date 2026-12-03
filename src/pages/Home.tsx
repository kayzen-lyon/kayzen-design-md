import { Generator } from "@/components/Generator";
import { KzButton, KzEyebrow, KzFaq, KzGridOverlay, KzSectionHead, type KzFaqItem } from "@/components/kz";
import { REPO_URL } from "@/lib/site";

const SAMPLE = `---
version: alpha
name: exemple.fr
colors:
  primary: "#B7481F"
  ink: "#1F2937"
  canvas: "#FFFFFF"
typography:
  display-xl:
    fontFamily: Outfit
    fontSize: 68px
    fontWeight: 800
    letterSpacing: -1.9px
rounded:
  full: 9999px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.full}"
---`;

const Hero = () => (
  <section className="kz-hero kz-surface-base" aria-labelledby="hero-title">
    <div className="kz-hero-sticky">
      <KzGridOverlay />
      <div className="kz-hero-stage kz-container">
        <div className="kz-hero-copy">
          <KzEyebrow>Générateur DESIGN.md open source</KzEyebrow>
          <h1 id="hero-title" className="kz-hero-title text-kz-hero">
            Le design system d'un site, <span className="kz-hero-title-2">mesuré en un fichier.</span>
          </h1>
          <p className="kz-hero-lede text-kz-lede">
            Donnez une adresse : l'outil ouvre la page dans un vrai navigateur, lit les styles calculés et écrit un DESIGN.md au format de Google, prêt pour Claude, Cursor, Copilot ou Replica. Gratuit, sans compte, et le code est à vous.
          </p>
          <div className="kz-hero-actions">
            <KzButton href="#generer">Générer mon DESIGN.md</KzButton>
            <KzButton href={REPO_URL} variant="ghost" target="_blank" rel="noopener noreferrer">
              Voir le code sur GitHub <span className="sr-only"> (nouvel onglet)</span>
            </KzButton>
          </div>
          <ul className="kz-hero-proof">
            <li>Licence MIT</li>
            <li>Sans compte ni crédits</li>
            <li>5 formats exportés</li>
            <li>Contrastes WCAG inclus</li>
          </ul>
        </div>
        <div className="kz-hero-visual">
          <figure className="kz-build">
            <div className="kz-build-frame">
              <div className="kz-build-bar">DESIGN-exemple.fr.md</div>
              <pre className="m-0 overflow-hidden p-5 text-[0.75rem] leading-relaxed text-[var(--kz-on-ink)] font-kz-mono">
                <code>{SAMPLE}</code>
              </pre>
            </div>
            <figcaption className="kz-build-caption">
              <span className="kz-build-steps">
                <span className="kz-build-step">
                  <span className="kz-build-step-n">01</span> Ouvrir
                </span>
                <span className="kz-build-step">
                  <span className="kz-build-step-n">02</span> Mesurer
                </span>
                <span className="kz-build-step" data-last>
                  <span className="kz-build-step-n">03</span> Écrire
                </span>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  </section>
);

const FORMATS = [
  { name: "DESIGN.md", text: "Le format ouvert de Google : jetons YAML en tête, puis la prose (couleurs, typographie, mise en page, profondeur, formes, composants, à faire et à éviter)." },
  { name: "Variables CSS", text: "Un bloc :root avec couleurs, polices, rayons, espacements et ombres, à coller tel quel dans une feuille de style." },
  { name: "Thème Tailwind", text: "Un objet à placer sous theme.extend : couleurs, familles, échelle typographique, rayons, espacements, ombres." },
  { name: "Jetons DTCG", text: "Le format W3C Design Tokens, lisible par Style Dictionary, Tokens Studio et les outils Figma." },
  { name: "Contexte Replica", text: "Un DESIGN-SYSTEM.md à déposer dans un starter Replica (GitHub) pour prototyper avec le style mesuré." },
];

const STEPS = [
  { n: "01", title: "Ouvrir la page", text: "Un navigateur Chromium charge la page, la fait défiler jusqu'en bas pour réveiller le contenu différé, puis attend les polices et les images." },
  { n: "02", title: "Mesurer", text: "Les styles calculés de chaque élément visible sont lus : titres, textes, liens, boutons, champs, cartes, en-tête et pied de page, plus les variables CSS de :root. La page est remesurée à 375, 768, 1024 et 1440 px." },
  { n: "03", title: "Écrire", text: "Un code déterministe regroupe les valeurs, nomme les rôles (primary, ink, canvas…), relie les composants aux jetons et vérifie les contrastes. Pas de modèle de langage : la même page donne le même fichier." },
];

const COMPARE = [
  ["Prix", "Crédits payants par génération", "Gratuit, sans limite de compte"],
  ["Code source", "Fermé", "MIT : lisez-le, modifiez-le, hébergez-le"],
  ["Compte", "Inscription requise", "Aucun"],
  ["Format", "Markdown maison", "DESIGN.md de Google (YAML + prose)"],
  ["Exports", "Selon l'offre", "DESIGN.md, CSS, Tailwind, DTCG, Replica"],
  ["Accessibilité", "Variable", "Contrastes WCAG calculés dans le fichier"],
  ["Rédaction", "Modèle de langage", "Déterministe et reproductible"],
];

const FAQ: KzFaqItem[] = [
  {
    q: "Qu'est-ce qu'un fichier DESIGN.md ?",
    a: (
      <p>
        Un fichier texte qui décrit un design system pour les agents IA : jetons (couleurs, typographie, rayons, espacements, composants) en YAML, puis des consignes en Markdown. Le format est publié par Google sous licence Apache-2.0 sur{" "}
        <a className="underline" href="https://github.com/google-labs-code/design.md" target="_blank" rel="noopener noreferrer">
          github.com/google-labs-code/design.md<span className="sr-only"> (nouvel onglet)</span>
        </a>
        .
      </p>
    ),
  },
  {
    q: "Est-ce vraiment gratuit ?",
    a: <p>Oui. Le service tourne sur l'offre gratuite de Cloudflare. Si le quota quotidien de navigateurs est épuisé, l'outil le dit, et vous pouvez l'installer chez vous ou sur votre propre compte Cloudflare en suivant le dépôt GitHub.</p>,
  },
  {
    q: "Quelles données gardez-vous ?",
    a: <p>L'adresse analysée et le résultat sont gardés 7 jours en cache pour éviter de relancer un navigateur. Aucun compte, aucun cookie, aucune mesure d'audience. Le détail est dans la page Confidentialité.</p>,
  },
  {
    q: "Pourquoi certaines valeurs manquent ?",
    a: <p>Seul l'état au repos de chaque élément est mesuré : survol, focus et erreurs ne le sont pas. Les feuilles de style d'un autre domaine ne livrent pas leurs media queries. Ces limites sont écrites en fin de fichier, dans « Known gaps ».</p>,
  },
  {
    q: "Puis-je analyser n'importe quel site ?",
    a: <p>Uniquement des pages publiques, une à la fois, comme le ferait un visiteur. Les adresses locales ou privées sont refusées. Respectez les droits de propriété du site : le fichier décrit un style, il ne vous donne pas le droit de copier une marque.</p>,
  },
  {
    q: "Comment l'utiliser avec Claude, Cursor ou Copilot ?",
    a: <p>Placez le fichier à la racine de votre projet sous le nom DESIGN.md et demandez à l'agent de le suivre. Pour Replica, déposez l'export « Contexte Replica » dans le dossier local-context du starter.</p>,
  },
];

export const Home = () => (
  <>
    <Hero />

    <section id="generer" className="kz-surface-paper py-[var(--section-y)] scroll-mt-[calc(var(--topbanner-h)+var(--header-h))]" aria-labelledby="gen-title">
      <div className="kz-container grid gap-10">
        <KzSectionHead id="gen-title" eyebrow="Générer" title="Une adresse, un fichier" lede="Collez l'URL d'une page publique. Le résultat s'affiche ici, avec ses nuanciers, son échelle typographique, ses contrastes et les cinq fichiers." />
        <Generator />
      </div>
    </section>

    <section id="formats" className="kz-surface-base py-[var(--section-y)]" aria-labelledby="formats-title">
      <div className="kz-container grid gap-10">
        <KzSectionHead id="formats-title" eyebrow="Formats" title="Cinq fichiers depuis la même mesure" />
        <ol className="grid gap-0 border-t border-border">
          {FORMATS.map((f, i) => (
            <li key={f.name} className="grid gap-2 border-b border-border py-6 md:grid-cols-12 md:gap-6">
              <span className="font-kz-mono text-kz-label text-kz-accent md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-kz-display text-kz-subtitle md:col-span-4">{f.name}</h3>
              <p className="text-kz-muted md:col-span-7">{f.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section id="methode" className="kz-surface-ink py-[var(--section-y)]" aria-labelledby="method-title">
      <div className="kz-container grid gap-12">
        <KzSectionHead id="method-title" eyebrow="Méthode" title="Mesuré, pas deviné" lede="Une capture d'écran ne dit ni la police exacte, ni l'interlettrage, ni le rayon d'un bouton. Le navigateur, lui, les connaît au pixel près." />
        <ol className="grid gap-10 md:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="grid content-start gap-3 border-t border-[var(--kz-line-strong)] pt-6">
              <span className="font-kz-mono text-kz-label text-kz-accent">{s.n}</span>
              <h3 className="font-kz-display text-kz-subtitle">{s.title}</h3>
              <p className="text-kz-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section id="open-source" className="kz-surface-base py-[var(--section-y)]" aria-labelledby="oss-title">
      <div className="kz-container grid gap-10">
        <KzSectionHead
          id="oss-title"
          eyebrow="Open source"
          title="Un outil commun, pas un abonnement"
          lede="Les générateurs de DESIGN.md existants sont fermés et facturés au crédit. Celui-ci est publié sous licence MIT pour la communauté : utilisez-le, auditez-le, améliorez-le."
          wide
        />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <caption className="sr-only">Comparaison avec les générateurs fermés</caption>
            <thead>
              <tr className="border-b border-border-strong">
                <th scope="col" className="py-3 pr-4 font-kz-mono text-kz-label text-kz-muted font-normal">Critère</th>
                <th scope="col" className="py-3 pr-4 font-kz-mono text-kz-label text-kz-muted font-normal">Outils fermés</th>
                <th scope="col" className="py-3 font-kz-mono text-kz-label text-kz-accent font-normal">Kayzen DESIGN.md</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(([k, a, b]) => (
                <tr key={k} className="border-b border-border">
                  <th scope="row" className="py-4 pr-4 font-display font-semibold">{k}</th>
                  <td className="py-4 pr-4 text-kz-muted">{a}</td>
                  <td className="py-4 font-medium">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div id="api" className="grid gap-4 rounded-[24px] border border-border bg-card p-6 sm:p-8 scroll-mt-[calc(var(--topbanner-h)+var(--header-h))]">
          <h3 className="font-kz-display text-kz-subtitle">API pour agents et scripts</h3>
          <p className="text-kz-muted">Le même moteur répond en texte brut, sans clé :</p>
          <pre className="overflow-x-auto rounded-xl kz-surface-ink p-4 text-xs font-kz-mono">
            <code>{`curl "${window.location.origin}/api/design.md?url=https://www.exemple.fr" -o DESIGN.md`}</code>
          </pre>
          <div className="kz-hero-actions !mt-2">
            <KzButton href={REPO_URL} target="_blank" rel="noopener noreferrer">
              Contribuer sur GitHub <span className="sr-only"> (nouvel onglet)</span>
            </KzButton>
          </div>
        </div>
      </div>
    </section>

    <section id="faq" className="kz-surface-paper py-[var(--section-y)]" aria-labelledby="faq-title">
      <div className="kz-container grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <KzSectionHead id="faq-title" eyebrow="FAQ" title="Questions fréquentes" />
        </div>
        <div className="lg:col-span-8">
          <KzFaq items={FAQ} />
        </div>
      </div>
    </section>
  </>
);
