# Épicerie Maman Ruth — site web

Site vitrine et boutique de l'Épicerie Maman Ruth (épices de cuisine), avec panier et demande de commande par WhatsApp.

- En ligne : https://mamanruthepice.pages.dev (Cloudflare Pages)
- Tout le site tient dans `index.html` ; les photos sont dans `img/`.

## Modifier les produits
Ouvrez `index.html` et cherchez **RÉGLAGES DE LA BOUTIQUE** (numéro WhatsApp, ville) et **LISTE DES PRODUITS**
(nom, catégorie, description, tailles et prix, photo). Enregistrez, puis envoyez la modification sur GitHub :
Cloudflare met le site à jour tout seul en 1 à 2 minutes.

## Photos
Les photos d'exemple viennent de Wikimedia Commons (licences libres, crédits dans le pied de page).
Remplacez-les par les vraies photos de la boutique en gardant le même nom de fichier, ou changez le champ `image` du produit.

## Application de stock (`/stock`)
Application très simple pour les vendeuses (photos, voix, marche sans internet) et espace patron avec l'inventaire du mois.

- Vendeuses : https://mamanruthepice.pages.dev/stock/
- Administration : https://mamanruthepice.pages.dev/stock/patron (boutiques, inventaire, produits, vendeuses)
- `stock/` : écrans ; `functions/stock/api/` : serveur ; `wrangler.toml` : base de données Cloudflare D1 ; `outils-stock/` : création de la base.
- Les produits et prix de l'application se modifient dans l'espace patron (onglet Produits), pas dans `index.html`.
- Aucun mot de passe n'est gardé dans ce dépôt. Les ventes et le stock sont dans la base Cloudflare, jamais sur GitHub.
- `stock/rapport.js` : rapport PDF du jour, de la semaine ou du mois, envoyé par WhatsApp depuis le téléphone de la vendeuse.
