# Référencement : ce qui est en place et ce qui vous revient

## En place

- Domaine `https://kreate.kayzen-lyon.com` (Workers custom domain). L'adresse `workers.dev` reste active ; les balises canonical pointent vers le domaine.
- `sitemap.xml` avec hreflang (fr, en, es, de) et `robots.txt` qui le déclare, générés à chaque `npm run build`.
- IndexNow : `npm run indexnow` signale toutes les adresses du sitemap à Bing, Yandex, Seznam et aux autres moteurs compatibles. La clé est publique par conception (`public/<clé>.txt`). À relancer après chaque déploiement qui ajoute ou change des pages.

## À faire avec vos comptes (gratuit)

Ces deux outils demandent de prouver que le domaine vous appartient. Je ne peux pas le faire à votre place.

### Google Search Console

1. Ouvrez https://search.google.com/search-console et ajoutez une propriété **Domaine** : `kayzen-lyon.com` (elle couvre `kreate.kayzen-lyon.com`).
2. Google vous donne un enregistrement DNS TXT. Ajoutez-le dans la zone DNS de `kayzen-lyon.com`, chez Cloudflare.
3. Une fois validé : menu **Sitemaps**, saisissez `https://kreate.kayzen-lyon.com/sitemap.xml`.

### Bing Webmaster Tools

1. Ouvrez https://www.bing.com/webmasters et choisissez **Importer depuis Google Search Console** : la vérification et le sitemap sont repris.
