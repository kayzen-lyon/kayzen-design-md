# Journal des versions

Les dates sont celles de la mise en ligne sur https://kreate.kayzen-lyon.com.

## 2026-12-04

- Design aligné sur kayzen-lyon.com : fond blanc, titres marine, orange Kayzen sur les boutons en pilule, sur-titres en capitales, bandeau et pied de page marine.
- Pied de page sur la structure de celui de Kayzen : bande de contact, autres projets libres de Kayzen, plan du site, barre légale, signature en filigrane.
- Panneau d'accessibilité identique à celui de Kayzen, avec le noir pur (OLED) en thème sombre ; le réglage « souligner les liens » est retiré.
- Dépôt GitHub renommé `kayzen-lyon/kayzen-kreate` (l'ancienne adresse redirige).
- Galerie de six sites mesurés (Stripe, Linear, Wikipédia, GOV.UK, Vercel, GitHub), régénérable avec `npm run gallery`.
- Comparaison de deux sites côte à côte (galerie ou historique) : couleurs par rôle, polices, rayons, contrastes.
- Historique local des analyses, écrit seulement quand le visiteur clique « Garder sur cet appareil ».
- Export de la palette en PNG, dans le résultat et dans la galerie.
- Le navigateur distant est fermé dès la fin de l'analyse au lieu de rester ouvert deux minutes : le quota gratuit quotidien dure plus longtemps.
- Tests de bout en bout Playwright (`npm run e2e`).
- Notification IndexNow des pages du sitemap (`npm run indexnow`).
- Mentions légales : coordonnées publiques de l'hébergeur Cloudflare.

## 2026-12-04 — identité Kreate

- Nouveau nom, logo, favicons et image de partage.
- Domaine `kreate.kayzen-lyon.com`, l'adresse `workers.dev` reste active.

## 2026-12-03

- Site multipage : Formats, Méthode, API, Comparatif, FAQ, Open source.
- Mega-menu à onglets illustrés, sélecteur de langue (fr, en, es, de), panneau d'accessibilité, retour en haut avec progression.
- Animation du héro, compteurs, bandeau d'exemples, grille bento.
- Prérendu statique de chaque page et langue, données structurées, sitemap avec hreflang, `llms.txt`.
- Mode local gratuit quand le quota du navigateur distant est épuisé.

## Première version

- Générateur DESIGN.md open source (MIT) sur Cloudflare Workers : DESIGN.md, variables CSS, thème Tailwind, jetons DTCG, contexte Replica.
