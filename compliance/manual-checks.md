# Vérifications d'accessibilité hors outil automatique

Faites le 4 décembre 2026 sur le build local (`wrangler dev`), avec un Chromium piloté par Playwright. Ce document a été produit avec l'aide d'une IA. Ce n'est pas un audit : il ne permet pas de déclarer le site conforme.

## Faites

| Vérification | Critère | Résultat |
|---|---|---|
| Affichage à 320 px de large (équivalent zoom 400 %) sur 12 pages, dont `/en` et `/de/galerie` | WCAG 1.4.10 | Aucun défilement horizontal de la page |
| 40 tabulations depuis le haut de l'accueil | WCAG 2.4.3, 2.4.7 | Ordre logique (lien d'évitement, en-tête, formulaire, exemples, liens, pied de page) ; chaque élément atteint a un contour de focus |
| Mega-menu : Entrée, flèches, Échap | WCAG 2.1.1, 2.4.3 | Ouverture, changement d'onglet, fermeture avec retour du focus au bouton (test `e2e/site.e2e.ts`) |
| Sélecteur de langue | WCAG 2.5.3 | Le nom accessible contient le code visible (« FR · … ») |
| Copie décorative du bandeau d'exemples | WCAG 4.1.2 | Plus d'élément focalisable sous `aria-hidden` |
| Bouton de retour en haut masqué | WCAG 4.1.2 | Rendu inerte (`inert`) au lieu de `aria-hidden` |
| Contrôle automatique eu-web-compliance sur le site en ligne | — | 0 non-conformité ; les points « à revoir » sont listés dans le dernier rapport de `compliance/reports/` |

## À faire par une personne

- Parcours complet avec un lecteur d'écran (NVDA sous Windows, VoiceOver sur iPhone) : générateur, annonce du résultat, mega-menu, galerie, comparaison.
- Zoom du navigateur à 200 % et 400 % sur ordinateur, et agrandissement du texte seul.
- Contrastes signalés « à revoir » par l'outil pendant les animations d'apparition : vérifier à l'œil l'état final.
- Usage sur mobile tactile réel (taille des cibles, menu mobile, bandeau défilant).
- Relecture des textes traduits (anglais, espagnol, allemand) par une personne qui parle la langue.
