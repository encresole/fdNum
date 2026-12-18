# Données du portail scientifique

## Périmètre

La note de réflexion sur la relance de la FDNum sert de base éditoriale. Les pages distinguent histoire et projets. La note et les classeurs originaux restent hors du dépôt. Les contacts personnels, les annotations de relecture et les informations internes de gouvernance ne sont pas importés.

## Chercheurs

Les 103 lignes de la feuille Chercheurs de « Chercheurs_droit_numerique_France-2.xlsx » alimentent data/chercheurs.json. Chaque fiche porte un identifiant à trois chiffres immuable. Ne jamais le réaffecter après un tri. L’interface sépare 95 entrées classées France de huit rattachements internationaux ou mixtes. Le filtre « Tous les profils » réunit les deux. Les disciplines sont regroupées par mots-clés, avec conservation du domaine détaillé dans la fiche. Les structures incluent laboratoires, facultés et autres unités. Les rattachements multiples ou historiques sont à contrôler.

L’annuaire affiche par défaut les 103 membres indiqués par le responsable du projet. Les noms et les 102 prénoms disponibles figurent dans le dépôt et dans l’image Docker. La fiche 096 conserve le seul nom de famille fourni. Les fonctions non confirmées sont signalées et les mentions sans intitulé exploitable sont omises. Les coordonnées et les notes internes restent hors du catalogue.

## Catalogue des formations

« formations_droit_numerique (2).xlsx » donne 11 DU, 48 M1 et 40 entrées dans la feuille M2 - Master. Ce dernier ensemble inclut des diplômes distincts du M2. Ce sont des entrées par niveau et non 99 diplômes nécessairement distincts. Aucune adresse personnelle ou direction nominative n’est reprise. Les 78 URL HTTPS sont conservées. Six liens HTTP et quinze entrées sans lien exploitable sont laissés sans bouton.

Le rattachement régional de data/formations.json est déduit du libellé de l’établissement. Contrôler les campus et les changements d’intitulé chaque année. Les cas non localisés, multi-établissements, internationaux ou polynésiens restent accessibles au sélecteur. Les treize contours métropolitains de data/regions.json sont issus d’IGN Admin Express COG 2018, [France GeoJSON](https://github.com/gregoiredavid/france-geojson), Licence ouverte, fichier regions-version-simplifiee.geojson, projection simplifiée et arrondie pour le SVG. Les étiquettes sont des comptes de résultats et non des points de campus.

## Veille et bibliographie

« VEILLE JURIDIQUE ET BIBLIOGRAPHIE EN DROIT DU NUMERIQUE.docx » donne après tri 10 revues, 14 ressources françaises et 16 européennes, 93 notices d’ouvrages et 45 notices de thèses. Les catégories sont dans data/references.json. Les éditions distinctes et les thèses ensuite éditées peuvent apparaître séparément. Les doubles notices repérées ont été rapprochées, notamment les thèses d’Aurélien Bamdé et de Christina Koumpli. Une attribution contradictoire du livre sur l’architecture normative d’Internet a été écartée. Les URL manifestement ambiguës ont été retirées ou remplacées par un portail institutionnel. Les paramètres de suivi UTM ont été supprimés.

Les références ne valent pas validation scientifique. Vérifier chaque citation, date, lien, droit de reproduction et condition d’accès auprès des éditeurs avant publication. Le fichier ne fournit pas de flux RSS validé.

## Mise à jour

Modifier les fichiers JSON dans une branche de travail. Utiliser des champs texte et des URL HTTPS sans identifiants. Préserver les identifiants et mettre à jour les tests de décompte après validation de la nouvelle édition. Relancer npm test, puis les vérifications navigateur et Docker décrites dans TESTS.md. Les données sont lues au démarrage.

Les rencontres dans data/demo.json restent fictives. Pour tester une annonce, utiliser une des catégories définies par la route /evenements, un titre, une description, une date ISO (échéance ou séance) et un lieu. Les dates passées sont exclues de l’agenda. Ne pas mélanger annonces réelles et démonstration sans revoir les libellés de provenance.
