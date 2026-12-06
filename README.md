# TchopMo, site du restaurant

Site vitrine et prise de commande du restaurant TchopMo (cuisine africaine).
Angular, composants standalone, sans dépendance supplémentaire.

Pages : Accueil, La carte (avec commande envoyée par WhatsApp), Galerie et avis, Notre histoire, Contact et réservation (formulaire envoyé par WhatsApp).

## Lancer le projet

Prérequis : [Node.js](https://nodejs.org) en version LTS récente (testé avec Node 22 et npm 10).

```bash
npm install     # installe les dépendances (une seule fois)
npm start       # lance le serveur de développement
```

Ouvrir http://localhost:4200. La page se recharge à chaque modification.

## Construire pour la mise en ligne

```bash
npm run build
```

Les fichiers à publier sont dans `dist/tchopmo/browser/`.

- Le build télécharge les polices Google Fonts : une connexion internet est nécessaire.
- Le site utilise des routes (`/carte`, `/galerie`...). Sur l'hébergeur (Netlify, Vercel, GitHub Pages...), il faut rediriger toutes les URL vers `index.html`, sinon un rafraîchissement sur `/carte` donne une erreur 404.

## Modifier le contenu

| À changer | Fichier |
| --- | --- |
| Numéro WhatsApp, adresse, horaires | `src/app/config.ts` |
| Plats, prix, descriptions, allergènes, options | `src/app/menu.data.ts` |
| Photos des plats | `public/img/` (le nom du fichier est indiqué par le champ `img` du plat) |
| Avis clients | `src/app/galerie/galerie.ts` |
| Textes de Contact (adresse, horaires, numéro) | `src/app/config.ts` |
| Textes de Notre histoire | `src/app/histoire/histoire.html` |
| Couleurs et polices | `src/styles.css` (variables en haut du fichier) |

## À remplacer avant la mise en ligne

Ces éléments sont provisoires :

- l'adresse et les horaires (`config.ts`, marqués « à confirmer » sur le site) ;
- les trois avis clients, qui sont fictifs ;
- les descriptions et les allergènes des plats, à faire relire par le restaurant ;
- les textes de Notre histoire ;
- l'association de chaque photo à son plat (Garba n'a pas encore de photo).

## Structure

```
src/app/
  app.*            en-tête, pied de page, panneau « Ma commande »
  cart.ts          panier et message WhatsApp
  menu.data.ts     données de la carte
  carte/           page La carte
  galerie/         page Galerie et avis
  histoire/        page Notre histoire
  contact/         page Contact et réservation
  icon.ts          icônes SVG
  reveal.ts        apparition des éléments au défilement
```

Les animations durent entre 150 et 300 ms et sont désactivées si le système demande de réduire les animations.
