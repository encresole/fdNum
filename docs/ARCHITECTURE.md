# Architecture et dépendances
Le navigateur reçoit du HTML déjà rendu. Express 5 dessert les fichiers publics et les polices locales, puis le routeur de src/controllers/pages.ts. Les routes /, /federation, /annuaire, /annuaire/:id, /structures, /formations, /recherche, /bibliographie, /actualites, /evenements, /ressources et /contact rendent le même layout EJS. Le nom de la vue vient exclusivement du serveur. /health retourne un JSON de disponibilité, indépendamment des flux.

## Données
Le contrôleur interroge ContentProvider. Les catalogues JSON locaux alimentent les profils, les formations et les références. Les filtres GET de l’annuaire combinent texte, périmètre, établissement, structure, thème et tri. Le mode public utilise des numéros de profil. Voir [Données](DONNEES.md) pour les limites et l’aperçu nominatif isolé. Pour un CMS, remplacer l’implémentation dans content.ts, valider son schéma et ses URL en entrée, conserver les identifiants, les titres et les dates ISO. Fournir l’agenda à venir dans l’ordre chronologique. Les libellés de démonstration sont à réviser au passage en données officielles.

## Outils
- Express pour le routage, EJS pour le rendu, Helmet pour les en-têtes et la politique de contenu, fast-xml-parser pour RSS. Aucun cookie de session, aucune écriture via formulaire. L’adresse de contact optionnelle est publique.
- Fontsource sert les WOFF2 latins de Lato et Montserrat sans requête à un fournisseur externe.
- TypeScript et les types Node/Express compilent le serveur vers dist. frontend/tsconfig.json exclut les types Node et compile vers public/js. Sass produit public/css/main.css. Playwright pilote Chrome pour les tests. Versions exactes dans package-lock.json.
- Les erreurs de saisie et chemins absents donnent des pages 400 et 404. Le gestionnaire 500 réserve les détails aux journaux. Les vues insèrent les contenus comme texte. Les URL RSS proviennent exclusivement de la configuration de l’exploitant.

Les illustrations des articles restent locales, y compris si un flux fournit une image. Le filtrage se fait côté serveur pour que les résultats soient partageables et utilisables sans script.
