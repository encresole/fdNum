# Hébergement et migration
## Installation
1. Sur une machine Linux équipée de Docker et du plugin Compose, copier le dépôt avec le verrou npm. Créer .env depuis .env.example, accessible seulement à l’exploitant. Définir PORT libre, SITE_URL comme origine HTTPS publique sans chemin (cartes de partage), CONTACT_EMAIL public si validé. Voir INTEGRATIONS.md pour les autres variables facultatives.
2. Exécuter `docker compose config --quiet` puis `docker compose up -d --build --wait`. La construction Node 24 compile les sources et retire les dépendances de développement. Le processus de production tourne sous node, sans capacités Linux et sur un système de fichiers en lecture seule.
3. Vérifier `docker compose ps`, `docker compose logs --tail 50 web` et `curl -fsS http://127.0.0.1:3000/health` en remplaçant le port si besoin. Attendu : {"status":"ok"}. Vérifier aussi l’accueil et une fiche. Pour arrêter la pile, `docker compose down`.
4. Le port est publié sur la boucle locale uniquement. Placer un proxy HTTPS sur l’hôte, rediriger HTTP vers HTTPS, transmettre Host et autoriser seulement les hôtes publics prévus pour les flux sortants. Protéger la prévisualisation par contrôle d’accès jusqu’à validation. Éviter de journaliser les recherches. Prévoir rotation des journaux, mises à jour et surveillance de /health.

## Transfert à la Fédération
Geler les éditions. Sauvegarder la révision, le verrou, les fichiers data et public, les documents validés et séparément la configuration chiffrée. Aucun volume ni base à copier pour cette version, le cache RSS se reconstitue. Obtenir la planche complète auprès du graphiste. Si un CMS a été ajouté, sauvegarder et restaurer ses médias et sa base avant bascule.

Recréer la pile sur la cible, renouveler les accès, ajuster SITE_URL et le proxy, tester avec le futur nom avant de déplacer le DNS. Contrôler TLS, /health, logo, fiches, menus, flux et partage. Conserver temporairement l’ancien service. En cas d’échec, restaurer DNS et configuration antérieurs, puis redéployer la révision sauvegardée. Après validation, retirer les accès personnels et arrêter l’ancienne pile. Aucun transfert public n’est effectué automatiquement.
