# 100 améliorations — Kreate

État au 4 décembre 2026. **[fait]** : appliqué et déployé sur https://kreate.kayzen-lyon.com. **[en partie]** : fait pour ce qui ne dépend pas de vous, le reste est indiqué.

## Navigation et structure (1–15)

1. [fait] Site en plusieurs pages au lieu d'une page d'atterrissage unique : Accueil, Formats, Méthode, API, Comparatif, FAQ, Open source.
2. [fait] Mega-menu « Explorer » à onglets verticaux (Outil, Formats, Ressources, Communauté).
3. [fait] Une illustration SVG animée par onglet du mega-menu.
4. [fait] Mega-menu au clavier : flèches haut/bas, Début/Fin, Échap qui rend le focus au déclencheur.
5. [fait] Ouverture au survol avec délai de fermeture de 200 ms ; un clic juste après le survol ne referme plus le menu.
6. [fait] Fermeture du menu quand le focus clavier quitte l'en-tête.
7. [fait] En-tête qui se cache au défilement vers le bas et revient vers le haut.
8. [fait] Bandeau supérieur (outil gratuit, lien vers le code).
9. [fait] Menu mobile en accordéon, avec langues, GitHub et appel à l'action.
10. [fait] `aria-current` sur le lien de la page active.
11. [fait] Lien d'évitement « Aller au contenu ».
12. [fait] Bouton de retour en haut avec anneau de progression de lecture.
13. [fait] Retour en haut qui rend le focus au contenu principal.
14. [fait] Page 404 dédiée, non indexée.
15. [fait] Pied de page en groupes de liens, avec les pages légales.

## Langues (16–23)

16. [fait] Quatre langues : français à la racine, `/en`, `/es`, `/de`.
17. [fait] Sélecteur de langue avec drapeaux SVG (licence MIT, crédit fourni).
18. [fait] Le sélecteur garde la page courante en changeant de langue.
19. [fait] Liste des langues au clavier (flèches, Échap, clic extérieur).
20. [fait] Nom accessible du sélecteur qui contient le code visible (« FR · Langue : Français… »).
21. [fait] `hreflang`, `lang` et `aria-current` sur chaque lien de langue.
22. [fait] Pages légales en français, signalées comme telles dans les autres langues.
23. [fait] Exemples d'adresse neutres (`example.com`) dans toutes les langues.

## Héro et animation (24–33)

24. [fait] Animation du héro : page simulée, balayage de mesure, étiquettes de valeurs, DESIGN.md qui s'écrit.
25. [fait] Bouton « Rejouer » de l'animation.
26. [fait] Fond de points masqué, sans dégradé décoratif.
27. [fait] Apparition échelonnée des éléments du héro.
28. [fait] Toutes les animations en CSS pur, sans bibliothèque ajoutée.
29. [fait] État final affiché par défaut : rien ne manque sans animation.
30. [fait] Animations désactivées si `prefers-reduced-motion` ou si le visiteur les coupe.
31. [fait] Compteurs animés (style Magic UI « Number Ticker ») qui affichent la valeur finale côté serveur.
32. [fait] Bandeau défilant d'exemples (style « Marquee ») avec bouton pause/lecture.
33. [fait] Défilement en pause au survol et au focus.

## Accessibilité (34–48)

34. [fait] Panneau d'accessibilité repris de kayzen-lyon.com : taille du texte, contraste renforcé, police très lisible, noir pur (OLED, en thème sombre), plus « réduire les animations ».
35. [fait] Réglages appliqués avant le premier affichage, sans clignotement.
36. [fait] Réglages stockés seulement quand le visiteur les change (déclaré dans la politique de confidentialité).
37. [fait] Copie décorative du bandeau défilant sans éléments focalisables.
38. [fait] Bouton de retour en haut rendu inerte quand il est masqué (plus d'`aria-hidden` sur un élément focalisable).
39. [fait] Onglets des fichiers générés au clavier (flèches).
40. [fait] Résultat focalisé et annoncé à la fin de l'analyse.
41. [fait] Progression de l'analyse annoncée par étapes.
42. [fait] Badges de contraste lisibles sans la couleur (« Réussi », « Gros texte »).
43. [fait] Cibles tactiles d'au moins 44 px dans l'en-tête.
44. [fait] Contours de focus visibles sur tous les contrôles.
45. [fait] Liste des manques en anglais marquée `lang="en"`.
46. [fait] Bouton de thème clair/sombre.
47. [fait] Grille de fond verticale (`KzGridOverlay`) supprimée.
48. [en partie] Vérifications hors outil automatique : affichage à 320 px sur 12 pages, parcours clavier, mega-menu (`compliance/manual-checks.md`). Le test au lecteur d'écran reste à faire par une personne.

## Générateur et résultat (49–66)

49. [fait] Lien direct `?url=` qui lance l'analyse.
50. [fait] Raccourci `/` pour aller au champ.
51. [fait] Bouton « Coller ».
52. [fait] Puces d'exemples cliquables.
53. [fait] Barre de progression et étapes pendant l'analyse.
54. [fait] Messages d'erreur clairs et traduits (quota, adresse invalide, délai, page vide).
55. [fait] Mode local gratuit quand le quota du navigateur distant est épuisé.
56. [fait] Lien de partage du résultat.
57. [fait] « Tout télécharger » (cinq fichiers).
58. [fait] Pastilles de couleur cliquables qui copient le code hexadécimal.
59. [fait] Aperçu typographique avec une phrase type.
60. [fait] Tableau des contrastes WCAG.
61. [fait] Copie et téléchargement par fichier.
62. [fait] Carte de résultat qui ne déborde plus sur les grands écrans.
63. [fait] Grande typographie tronquée proprement au lieu de chevaucher le tableau.
64. [fait] Historique local des analyses, écrit seulement sur « Garder sur cet appareil », effaçable, déclaré dans la politique de confidentialité.
65. [fait] Comparaison de deux sites côte à côte (galerie ou historique) : couleurs par rôle, polices, rayons, contrastes.
66. [fait] Export de la palette en PNG, dans le résultat et dans la galerie.

## SEO et SXO (67–82)

67. [fait] Prérendu statique de chaque page dans chaque langue (30 pages + 404).
68. [fait] Titre et description propres à chaque page et langue.
69. [fait] URL canoniques sans redirection de barre finale.
70. [fait] `hreflang` et `x-default` dans les pages et dans le sitemap.
71. [fait] Données structurées : WebApplication et Organization.
72. [fait] FAQPage sur la FAQ.
73. [fait] Fil d'Ariane (BreadcrumbList) sur les pages internes.
74. [fait] Open Graph et Twitter, avec image 1200×630.
75. [fait] `sitemap.xml` et `robots.txt` générés.
76. [fait] `llms.txt` pour les moteurs de réponse.
77. [fait] Manifeste web.
78. [fait] Page Comparatif (intention « alternative à… »).
79. [fait] Page API avec exemples `curl` copiables.
80. [fait] Hydratation React au lieu d'un rendu à vide.
81. [en partie] IndexNow en place (`npm run indexnow`) ; Google Search Console et Bing demandent votre compte : marche à suivre dans `docs/REFERENCEMENT.md`.
82. [fait] Domaine `kreate.kayzen-lyon.com`, `workers.dev` gardé pour les liens existants.

## Contenu et confiance (83–90)

83. [fait] Grille « bento » des avantages, en cellules de tailles différentes.
84. [fait] Effet de lumière qui suit le pointeur (style « spotlight »).
85. [fait] Bloc de chiffres sur fond encre.
86. [fait] Extraits de formats signalés comme raccourcis, sans fausse analyse revendiquée.
87. [fait] Page Méthode : ce qui est mesuré et ce qui ne l'est pas.
88. [fait] Page Open source : contribuer, héberger, pile technique.
89. [fait] Galerie de six sites mesurés avec le moteur de l'outil dans Chromium (`npm run gallery` pour la régénérer).
90. [fait] Journal des versions public (`CHANGELOG.md`), lié depuis le pied de page.

## Technique, sécurité et conformité (91–100)

91. [fait] CSP stricte sans style en ligne dans le HTML prérendu.
92. [fait] En-tête `Content-Type` avec charset pour chaque page.
93. [fait] Hébergement statique sur Cloudflare Workers, sans fonction propre à Vercel.
94. [fait] Aucune dépendance payante ajoutée.
95. [fait] Code d'erreur par type d'échec dans le mode local.
96. [fait] `dist-ssr/` et `.claude/` ignorés par Git.
97. [fait] Contrôle eu-web-compliance relancé : 0 non-conformité automatique, 73 points à revoir, 25 vérifications manuelles.
98. [en partie] Adresse, téléphone et garanties de transfert de Cloudflare renseignés d'après ses pages officielles. Les bases légales et la durée des journaux de l'hébergeur restent entre crochets : c'est à l'éditeur de les décider.
99. [fait] Six tests de bout en bout Playwright (`npm run e2e`), dont une analyse complète en mode local, l'historique et l'export PNG.
100. [fait] Quota gratuit préservé : le navigateur distant est fermé dès la fin de l'analyse au lieu de rester ouvert deux minutes. L'offre payante reste une décision à prendre de votre côté.
