# Données du portail scientifique

## Périmètre

La note de réflexion sur la relance de la FDNum sert de base éditoriale. Les pages distinguent histoire et projets. La note et les classeurs originaux restent hors du dépôt. Les contacts personnels, les annotations de relecture et les informations internes de gouvernance ne sont pas importés.

## Chercheurs

Les 103 lignes de la feuille Chercheurs de « Chercheurs_droit_numerique_France-2.xlsx » alimentent data/chercheurs.json. Chaque fiche porte un identifiant à trois chiffres immuable. Ne jamais le réaffecter après un tri. L’interface sépare 95 entrées classées France de huit rattachements internationaux ou mixtes. Le filtre « Tous les profils » réunit les deux. Les disciplines sont regroupées par mots-clés, avec conservation du domaine détaillé dans la fiche. Les structures incluent laboratoires, facultés et autres unités. Les rattachements multiples ou historiques sont à contrôler.

Les numéros remplacent les noms par défaut. Les combinaisons de domaines et de rattachements peuvent néanmoins rendre une personne identifiable. Vérifier la diffusion de chaque profil et prévoir un contact de rectification avant ouverture publique. L’annuaire ne constitue pas un registre des adhérents.

## Aperçu nominatif réservé à la relecture

Le fichier local private/identities.json est exclu de Git et du contexte Docker. Il contient 102 identités avec prénom disponible. Le rôle n’est repris que pour les lignes dont le statut est indiqué comme vérifié dans la source. Une mention de vérification ne vaut pas autorisation de publication. Les noms d’auteurs déjà cités dans les références bibliographiques restent dans leurs notices.

Pour reconstituer ce fichier sur un poste autorisé, reprendre les colonnes prénom et nom, rattachées à l’identifiant de la fiche après contrôle manuel de la correspondance. Ne jamais importer la feuille entière. Exemple de structure fictive :

```json
{"001":{"name":"Exemple fictif","role":""}}
```

Le mode de relecture rend les noms visibles à toute personne pouvant accéder au serveur. Utiliser uniquement sur un poste isolé sans tunnel ni proxy. Avec le fichier privé présent, depuis PowerShell :

```powershell
$env:PORT=3197
docker compose -p fdnum-relecture -f compose.yaml -f compose.preview.yaml up -d --build --wait
```

Ouvrir http://127.0.0.1:3197/annuaire puis arrêter la relecture dès la fin du contrôle :

```powershell
docker compose -p fdnum-relecture -f compose.yaml -f compose.preview.yaml down
Remove-Item Env:PORT
```

La configuration Compose normale n’active jamais cette option. Ne pas conserver les recherches nominatives dans des captures ou journaux partagés.

## Catalogue des formations

« formations_droit_numerique (2).xlsx » donne 11 DU, 48 M1 et 40 entrées dans la feuille M2 - Master. Ce dernier ensemble inclut des diplômes distincts du M2. Ce sont des entrées par niveau et non 99 diplômes nécessairement distincts. Aucune adresse personnelle ou direction nominative n’est reprise. Les 78 URL HTTPS sont conservées. Six liens HTTP et quinze entrées sans lien exploitable sont laissés sans bouton.

Le rattachement régional de data/formations.json est déduit du libellé de l’établissement. Contrôler les campus et les changements d’intitulé chaque année. Les cas non localisés, multi-établissements, internationaux ou polynésiens restent accessibles au sélecteur. Les treize contours métropolitains de data/regions.json sont issus d’IGN Admin Express COG 2018, [France GeoJSON](https://github.com/gregoiredavid/france-geojson), Licence ouverte, fichier regions-version-simplifiee.geojson, projection simplifiée et arrondie pour le SVG. Les étiquettes sont des comptes de résultats et non des points de campus.

## Veille et bibliographie

« VEILLE JURIDIQUE ET BIBLIOGRAPHIE EN DROIT DU NUMERIQUE.docx » donne après tri 10 revues, 14 ressources françaises et 16 européennes, 93 notices d’ouvrages et 45 notices de thèses. Les catégories sont dans data/references.json. Les éditions distinctes et les thèses ensuite éditées peuvent apparaître séparément. Les doubles notices repérées ont été rapprochées, notamment les thèses d’Aurélien Bamdé et de Christina Koumpli. Une attribution contradictoire du livre sur l’architecture normative d’Internet a été écartée. Les URL manifestement ambiguës ont été retirées ou remplacées par un portail institutionnel. Les paramètres de suivi UTM ont été supprimés.

Les références ne valent pas validation scientifique. Vérifier chaque citation, date, lien, droit de reproduction et condition d’accès auprès des éditeurs avant publication. Le fichier ne fournit pas de flux RSS validé.

## Mise à jour

Modifier les fichiers JSON dans une branche de travail. Utiliser des champs texte et des URL HTTPS sans identifiants. Préserver les identifiants et mettre à jour les tests de décompte après validation de la nouvelle édition. Relancer npm test, puis les vérifications navigateur et Docker décrites dans TESTS.md. Les données sont lues au démarrage.

Les rencontres dans data/demo.json restent fictives. Pour tester une annonce, utiliser une des catégories définies par la route /evenements, un titre, une description, une date ISO (échéance ou séance) et un lieu. Les dates passées sont exclues de l’agenda. Ne pas mélanger annonces réelles et démonstration sans revoir les libellés de provenance.
