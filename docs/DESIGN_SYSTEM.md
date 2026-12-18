# Système visuel
Fond blanc, encre #102A4C, filets #D9DEE7, or #CDA887 réservé aux accents et aux surfaces sur bleu. La variante web du logo 5 reprend le bleu et le doré de la charte (voir LOGO.md). Pile système Segoe UI ou équivalent. Titres serrés, paragraphes courts, grille centrée et généreuse. Illustration en gravure axonométrique, circuits et carrés en écho au fronton. Verre uniquement sur le menu. Contrastes de sections, listes séparées par filets, boutons avec flèches. Focus visible et mouvement réduit prioritaires.

## Réglages du prototype
La proposition typographique du cahier est retenue : Montserrat 700 pour les titres, Lato 400 pour le texte, hébergées localement. Les polices système servent de repli. La grille est limitée à 1344 px, avec un pas de 8 px, des gouttières de 32 px et des rayons de 8 px. Les variables de main.scss alimentent les propriétés CSS de :root, dont --ink, --gold, --line, --space, --shadow et --speed (240 ms).

La navigation bascule à 1150 px. La grille éditoriale passe à deux colonnes à 900 px et à une à 740 px. Le titre reste en premier sur téléphone. Préserver la lecture sans animation et la géométrie des groupes SVG quand le mouvement est réduit. Employer le beige en décoration uniquement sur blanc. Le bleu nuit sur blanc sert au texte principal.

## Mode sombre
Le bouton lune/soleil mémorise le choix localement (fdnum-theme). Le premier affichage est clair, même sur un système sombre. Sur fond sombre, le logo est affiché en blanc par CSS. Écrire les règles SCSS en blocs multilignes.
