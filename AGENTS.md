# Reprendre le prototype FDNum
Objectif du stage L3 : présenter le droit du numérique et rendre le réseau de la Fédération Nationale du Droit du Numérique consultable. Lire docs/ANALYSE_PROJET.md avant de changer une rubrique. Ne jamais modifier les PDF originaux. Les données de démonstration et les propositions de missions doivent rester identifiables.

## Développement
- Depuis la racine, Node 24, npm ci puis npm run dev. npm run build génère dist et public/{css,js}. Ne pas éditer ces sorties. npm start charge .env s’il existe.
- src/server.ts gère le démarrage, app.ts le middleware Express, controllers/pages.ts les routes et leurs modèles de vue. src/services/content.ts isole le stockage, data/demo.json fournit les exemples. Implémenter ContentProvider pour un futur CMS. Garder les flux et les intégrations côté serveur.
- TypeScript strict. Fonctions courtes, identifiants anglais, interface et documentation françaises. Modules ES natifs dans frontend/ts avec imports .js, CommonJS dans src. Éviter les bibliothèques d’interface.
- views/layout.ejs compose les pages, partials et components. Échapper les valeurs avec <%= %>. Réserver le HTML brut aux inclusions de confiance et fragments constants. Vérifier les URL, les énumérations et les longueurs avant rendu. Aucun secret client.
- frontend/scss/main.scss porte les variables, _navigation.scss la barre. Respecter les quatre couleurs de docs/DESIGN_SYSTEM.md, Montserrat et Lato locales. Utiliser uniquement public/logos/fdnum.svg et favicon.svg issus de la planche 5, sans changement de couleur, de ratio ou de symbole. Le palais illustré ne remplace jamais le logo.
- Garder le menu utilisable au clavier et au toucher. Préserver les liens et le formulaire GET sans JS. Limiter l’effet de verre à la navigation et respecter reduced-motion sans retirer les transformations géométriques du SVG.
- Exécuter npm test puis node tests/browser.cjs avec Chrome et un serveur de démonstration démarré. Relire les cinq captures. Toute modification du conteneur demande docker compose up -d --build --wait et contrôle de /health.

## Transfert
Aucun domaine personnel, état local persistant ou service tiers obligatoire. Conserver .env hors Git et tester le transfert selon docs/DEPLOIEMENT.md. Priorités suivantes : valider les personnes et textes, choisir la gestion éditoriale puis activer uniquement les intégrations autorisées. Voir docs/ROADMAP.md.
