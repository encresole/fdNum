# Vérifier le site

## Procédure locale

Depuis la racine du dépôt, avec Node 24, npm et Google Chrome installés, laisser les flux RSS désactivés et lancer les commandes suivantes.

```sh
npm ci
npm test
npm start
```

Dans un deuxième terminal, lancer `node tests/browser.cjs`. Si le port est personnalisé, définir la même variable `PORT` dans les deux terminaux.

## Contrôles automatisés

- Les tests npm compilent le projet et vérifient les données, les flux simulés, les cibles LinkedIn, les réponses HTTP, les en-têtes et l’échappement des entrées.
- Chrome vérifie la navigation au clavier et au toucher, les deux thèmes, les liens internes, les ancres, les débordements horizontaux et les erreurs JavaScript.
- Les parcours couvrent notamment l’annuaire, la carte des formations, la bibliographie et l’agenda. Une passe mobile désactive JavaScript.

## Relecture visuelle

Les cinq captures de l’accueil sont régénérées dans `build/captures/`, hors Git. Relire les formats 1920 × 1080, 1440 × 900, 1280 × 720, 768 × 1024 et 390 × 844. Contrôler le menu, les titres et l’illustration. À 768 px, vérifier que la perspective du dessin est conservée malgré la réduction des animations.

Les tests locaux ne couvrent pas les liens externes, les lecteurs d’écran, les appareils physiques, Firefox, Safari ou la charge en production. Prévoir un audit d’accessibilité séparé. Pour vérifier le conteneur et la route `/health`, suivre le [guide de déploiement](DEPLOIEMENT.md).
