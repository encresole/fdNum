# Compte rendu du site FDNum

Le prototype réalisé pendant le stage de licence 3 réunit les membres de la Fédération Nationale du Droit du Numérique, les formations et les ressources scientifiques. Il permet de parcourir le réseau sans compte et de partager une recherche par son URL.

## Ce que peut faire un visiteur

| Rubrique | Fonctionnalités disponibles |
| --- | --- |
| Accueil et À la une | Parcourir les sujets mis en avant, consulter les annonces et accéder aux rubriques principales. |
| Fédération et contact | Découvrir l’histoire, les missions et les axes de recherche. Consulter les propositions de gouvernance et les informations disponibles sur l’adhésion. |
| Annuaire et structures | Rechercher parmi 103 membres par nom, établissement, laboratoire ou thème. Trier par nom, distinguer les 95 profils classés en France des 8 profils internationaux ou mixtes, puis ouvrir une fiche. |
| Formations | Explorer 99 entrées de DU, M1 et M2. Combiner texte, niveau et région, utiliser la carte métropolitaine ou la liste des zones et accéder aux fiches externes disponibles. |
| Recherche et ressources | Explorer 40 sources de veille et 138 notices bibliographiques, dont 45 thèses. Filtrer par type et par thème. Consulter les propositions de projets et de groupes de recherche. |
| Agenda scientifique | Filtrer les rencontres, soutenances, appels et recrutements à venir. Les échéances passées disparaissent de la liste. |

Le site s’ouvre en thème clair et mémorise le choix du thème sombre dans le navigateur. Sur mobile, le texte ouvre la rubrique et la flèche déplie son sous-menu. Les formulaires de recherche restent utilisables sans JavaScript. Les animations tiennent compte de la préférence de réduction des mouvements.

## Du clic à la page affichée

Une recherche de master en Corse illustre le fonctionnement interne.

1. Le visiteur choisit M1 et la Corse. La carte et le formulaire transmettent les filtres dans l’URL de la page `/formations`.
2. Express reçoit la requête. Le contrôleur `src/controllers/pages.ts` vérifie les paramètres et demande les formations au service `src/services/content.ts`.
3. Le service fournit les données chargées au démarrage. Le contrôleur filtre les cursus et prépare les résultats et les compteurs régionaux.
4. Les vues EJS produisent le HTML avec le menu et le pied de page communs. Le navigateur applique les styles compilés depuis SCSS. Les modules TypeScript compilés en JavaScript ajoutent les interactions.

## Comment mettre le site à jour

| Élément à modifier | Emplacement |
| --- | --- |
| Profils et rattachements | `data/chercheurs.json`. Conserver les identifiants pour préserver les liens vers les fiches. |
| Cursus et contours de la carte | `data/formations.json` et `data/regions.json` |
| Veille, livres et thèses | `data/references.json` |
| Actualités et événements de démonstration | `data/demo.json` |
| Pages, navigation et affichage | `views/`, `frontend/scss/` et `frontend/ts/` |
| Contact, LinkedIn et flux RSS | Variables d’environnement décrites dans le [guide des intégrations](INTEGRATIONS.md) |

Les données sont actuellement maintenues dans des fichiers. Après une modification, lancer les [tests](TESTS.md), redémarrer le serveur ou reconstruire l’image Docker selon le [guide de déploiement](DEPLOIEMENT.md). La route `/health` vérifie que le serveur répond. Elle ne contrôle ni les liens externes ni la fraîcheur des données.

## Limites et décisions avant diffusion

- **Annuaire.** Les noms figurent dans les fichiers du site et dans l’image Docker. Un prénom manque. Les fonctions incertaines sont signalées. Les coordonnées personnelles et les notes internes sont exclues. Vérifier les rattachements et prévoir un contact de rectification. Voir la [provenance des données](DONNEES.md).
- **Contenus.** Les annonces locales sont fictives. Les textes de gouvernance, les partenariats, les modalités d’adhésion et le concours restent à valider. Le site ne recueille aucune inscription.
- **Services externes.** Le lecteur RSS fonctionne côté serveur une fois les sources configurées. LinkedIn se limite à un lien. La synchronisation HAL reste à développer.
- **Administration.** Le prototype ne comporte ni espace membre ni interface de publication. Le choix de WordPress ou d’une autre solution éditoriale reste ouvert. L’interface `ContentProvider` sépare l’accès aux données du rendu des pages.

Pour la reprise du projet, consulter [l’architecture](ARCHITECTURE.md), le [dossier de réunion](REUNION_08_JANVIER.pdf) et la [feuille de route](ROADMAP.md).
