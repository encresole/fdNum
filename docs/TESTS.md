# Vérification navigateur

Depuis la racine, avec Node, npm et Google Chrome installés, lancer `npm ci`, puis `npm run dev`. Dans un deuxième terminal, lancer `node tests/browser.cjs`. Définir la même variable `PORT` dans les deux terminaux si nécessaire. Utiliser les données de démonstration et laisser le RSS désactivé. Le script remplace les captures de l’accueil.

## Comparaison visuelle

Inspection à 1440 × 900 avec survol de [Mac chez Apple](https://www.apple.com/) et de [Products chez Docker](https://www.docker.com/). Apple étend une barre fixe de 44 px en trois colonnes sur fond clair et floute le contenu sous le menu. Docker conserve le cadre sombre de sa barre de 54 px autour du panneau et sépare ses liens par un filet. Sur FDNum, la barre plus haute garde la signature du logo 5 lisible. Le panneau prolonge le fond de la barre. La composition en deux parties de Docker devient un titre bleu nuit à gauche et une gravure de palais de justice à droite, avec des pixels beige doré. Sur téléphone, l’illustration vient après les actions.

## Contrôles

- Captures en pixels CSS de [1920 × 1080](captures/1920.png), [1440 × 900](captures/1440.png), [1280 × 720](captures/1280.png), [768 × 1024](captures/768.png) et [390 × 844](captures/390.png). Animations terminées pour la capture. La tablette teste la réduction des mouvements.
- Survol, changement de rubrique, clic extérieur, Entrée, Tabulation et Échap avec retour du focus. Ouverture et fermeture tactiles sur mobile.
- Défilement, apparition des contenus, changement de la barre. Un défaut de rendu à 768 px a révélé que la préférence de réduction des animations supprimait aussi la perspective du SVG. Le test vérifie désormais la conservation de la transformation.
- Parcours des liens internes et vérification des cibles des fragments sur ordinateur et mobile. Contrôle de largeur après chargement des polices, erreurs JavaScript et console.
- Tri inverse, filtre thématique, recherche combinée, ouverture d’une fiche puis recherche sans résultat aux cinq formats. Vérification du même parcours sans JavaScript en 390 px.

## Résultats de la V2

Avec les catalogues publics et les flux désactivés, Chrome 159 a parcouru 211 pages et vérifié 447 ancres sur ordinateur puis sur mobile. Les cinq captures ont été relues. Le parcours couvre aussi les filtres de l’annuaire, la carte des formations en Corse, les thèses et une catégorie vide de l’agenda. Les liens externes restent à contrôler séparément.

Les tests npm et le démarrage Docker avec contrôle de /health ont réussi. Les tests couvrent les 103 noms et la recherche dans les deux ordres. Le montage privé facultatif a été testé séparément avec 102 identités.

## Résultats historiques de la V1

Chrome 159.0.8154.59 sous Windows, Playwright sans interface graphique. Les parcours ont réussi, y compris le passage immédiat d’Entrée à Tabulation. Les cinq captures ont été relues. La perspective est rétablie à 768 px. 16 pages et 25 ancres distinctes contrôlées dans chacun des deux parcours de liens. Aucune erreur console ou JavaScript détectée, aucun débordement horizontal mesuré.

Sur une navigation locale par taille avec contexte neuf, fin de chargement entre 141 et 212 ms et 91 123 à 99 484 octets de ressources transférés hors HTML selon les entrées Performance disponibles au chargement. Ces mesures n’incluent pas les ressources différées hors écran et ne prédisent pas le délai en production.

Ces tests locaux sur Chrome ne valent ni audit RGAA, ni test en charge. Ils ne couvrent pas les lecteurs d’écran, les appareils physiques, Firefox, Safari ou les services externes.

## Recette du conteneur
Dernière passe sur la pile locale fdnum-verify, port 3131. Construction depuis le verrou npm, santé Docker et réponse de /health vérifiées. Les cinq parcours et le parcours sans JS ont réussi sur cette version. Chargement local entre 110 et 354 ms, de 92 121 à 100 482 octets de ressources hors HTML. Les quatre tests npm couvrent données, flux simulés, cibles LinkedIn et HTTP (400, 404, CSP, échappement, accents, santé).

Deux passes visuelles ont ajusté la fragmentation du fronton, les espacements, la navigation immédiate au clavier et la perspective en mouvement réduit, puis le flou derrière les panneaux, les dates des actualités et la composition de la page Fédération.
