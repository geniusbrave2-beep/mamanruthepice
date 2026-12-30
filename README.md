# Épicerie Maman Ruth — site web

Site vitrine et boutique de l'Épicerie Maman Ruth (épices de cuisine), avec panier et demande de commande par WhatsApp.

- En ligne : https://mamanruthepice.pages.dev (Cloudflare Pages)
- Tout le site tient dans `index.html` ; les photos sont dans `img/`.

## Modifier les produits
Les produits, prix, photos et « épuisé » viennent de l'application Stock (https://mamanruth-stock.pages.dev/stock > Produits).
Un changement là-bas apparaît sur le site à la visite suivante. Un produit caché dans Stock est caché ici aussi.
Dans `index.html` : réglages (numéro WhatsApp, ville), petites descriptions (`DESC`) et liste de secours (`SECOURS`), montrée si Stock ne répond pas.

## Photos
Les photos d'exemple viennent de Wikimedia Commons (licences libres, crédits dans le pied de page).
Remplacez-les par les vraies photos de la boutique en gardant le même nom de fichier, ou changez le champ `image` du produit.
