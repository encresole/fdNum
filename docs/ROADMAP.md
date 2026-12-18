# Feuille de route de la FDNum

## Priorités proposées pour la réunion du 8 janvier 2027

Les dix priorités ci-dessous sont à discuter avec l’équipe. La difficulté est indicative. Le [dossier de réunion](REUNION_08_JANVIER.pdf) présente le cahier des charges et les options WordPress.

| Rang | Fonctionnalité | Difficulté estimée |
| --- | --- | --- |
| 1 | Recherche globale | Facile |
| 2 | Carte interactive des chercheurs | Moyenne |
| 3 | Comparateur de formations | Moyenne |
| 4 | Fiches individuelles enrichies | Facile |
| 5 | Calendrier interactif | Moyenne |
| 6 | Synchronisation avec HAL | Moyenne |
| 7 | Export bibliographique | Facile |
| 8 | Chiffres clés animés | Facile |
| 9 | Interface d’administration | Complexe |
| 10 | Version anglaise | Complexe |

Commencer par les améliorations réalisables avec le prototype actuel. Attendre la décision sur WordPress et l’hébergement avant de développer une administration et de choisir une base de données.

## Points à valider avant diffusion

1. **Avant diffusion** — valider la dénomination, la signature graphique vectorielle complète, les marges, missions, axes, partenaires, statuts de membres et consentements. Recueillir les contenus réels, le contact, les modalités d’adhésion, les mentions et la politique de confidentialité. Retirer les exemples une fois les remplacements approuvés.
2. **Recette** — essais avec utilisateurs, clavier et lecteurs d’écran, zoom, Safari et Firefox, audit RGAA, budgets de performance sur réseau mobile. Vérifier les liens externes et la licence de chaque ressource.
3. **Édition** — désigner les responsables et choisir l’outil d’administration selon leurs besoins. Brancher ContentProvider, préciser publication, archivage des rencontres passées, recherche paginée si le volume le nécessite et sauvegardes.
4. **Intégrations** — valider les flux, droits de reprise et cible LinkedIn. Étudier séparément la lecture et la publication avec les permissions officielles. Aucun engagement de synchronisation.
5. **Hébergement** — répéter la migration, consigner le retour arrière, faire administrer le domaine, la configuration et les sauvegardes par la Fédération.

## Fonctionnalités par rubrique

Les cases cochées indiquent ce qui existe dans le prototype. Les cases ouvertes regroupent les propositions à arbitrer. Les contenus de démonstration restent identifiés jusqu’à leur remplacement.

### Design et expérience utilisateur

- [ ] Rechercher dans toutes les rubriques avec un bouton accessible et le raccourci `Ctrl + K`.
- [ ] Animer les chiffres clés au défilement en respectant les préférences de réduction des animations.
- [ ] Présenter les logos officiels des universités partenaires dans un carrousel.
- [ ] Ajouter une pagination animée à l’annuaire.
- [ ] Autoriser la sélection de plusieurs valeurs par filtre.
- [ ] Compléter le fil d’Ariane avec des liens vers les rubriques intermédiaires.
- [ ] Ajouter un bouton flottant de retour en haut sur les pages longues.
- [ ] Afficher la progression de lecture des articles.
- [ ] Personnaliser les pages d’erreur 404 et 500 avec des liens de retour utiles.
- [ ] Proposer le partage et la copie des liens.
- [ ] Étendre les microanimations aux cartes et aux icônes qui en ont besoin.
- [ ] Afficher des aperçus de chargement pour les contenus dynamiques.

### Annuaire des membres

- [x] Rechercher par spécialité et par établissement.
- [ ] Enrichir les fiches avec des photos autorisées et des biographies relues.
- [ ] Localiser les chercheurs par ville sur une carte interactive après vérification des lieux de rattachement.
- [ ] Ajouter les liens individuels LinkedIn, HAL et ORCID validés.
- [ ] Afficher les dernières publications de chaque membre à partir de la synchronisation HAL.
- [ ] Suggérer des chercheurs travaillant sur des thèmes proches.
- [ ] Présenter un organigramme interactif après confirmation de la gouvernance.
- [ ] Exporter une fiche en PDF.
- [ ] Permettre à chaque membre de proposer une correction de sa fiche.

### Formations

- [ ] Créer un comparateur avec sélection de plusieurs cursus et affichage côte à côte.
- [ ] Enregistrer les favoris localement dans le navigateur.
- [ ] Filtrer par ville, alternance et modalités d’enseignement.
- [ ] Créer une fiche détaillée par diplôme.
- [ ] Indiquer les dates, les critères et les liens officiels de candidature.
- [ ] Présenter les débouchés professionnels.

### Événements

- [ ] Ajouter une vue mensuelle interactive à l’agenda.
- [ ] Permettre l’inscription aux événements.
- [ ] Exporter les événements vers Google Calendar, Outlook et Apple Calendar.
- [ ] Proposer un compte à rebours avant un colloque.
- [ ] Conserver les événements passés dans des archives consultables.
- [ ] Publier des comptes rendus téléchargeables.
- [ ] Créer des galeries de photos autorisées.
- [ ] Gérer les appels à communications, leurs échéances et leur clôture.

### Recherche et veille juridique

- [x] Consulter les sources de veille juridique françaises et européennes.
- [x] Rechercher dans les catalogues documentaires et filtrer par thématique.
- [ ] Synchroniser les publications avec HAL après contrôle des identifiants et des homonymes.
- [ ] Activer l’agrégation automatique sur des flux RSS approuvés. Le lecteur côté serveur existe déjà.
- [ ] Exporter les références bibliographiques au format BibTeX.
- [ ] Publier une sélection des travaux scientifiques du mois.
- [ ] Suivre les évolutions législatives avec des liens vers les textes officiels.

### Administration

- [ ] Créer un tableau de bord avec des statistiques.
- [ ] Gérer les membres, les formations, les événements et les publications.
- [ ] Proposer un éditeur de texte enrichi.
- [ ] Importer et exporter les données au format Excel.
- [ ] Organiser une bibliothèque de médias.
- [ ] Définir les rôles et les permissions.
- [ ] Enregistrer des brouillons et programmer les publications.
- [ ] Conserver l’historique des modifications.
- [ ] Mettre en place une validation avant publication.
- [ ] Automatiser les sauvegardes et tester la restauration.

### Espace membre

- [ ] Mettre en place une connexion sécurisée.
- [ ] Permettre la modification de sa fiche personnelle avec relecture.
- [ ] Recueillir et suivre les demandes d’adhésion.
- [ ] Partager des documents privés selon les droits d’accès.
- [ ] Créer des espaces pour les groupes de travail.
- [ ] Proposer des notifications configurables.
- [ ] Réserver un annuaire interne aux membres habilités.
- [ ] Gérer les cotisations si la Fédération en prévoit.

### Communication et référencement

- [ ] Proposer une version anglaise et désigner les responsables des traductions.
- [ ] Mettre en place une newsletter avec inscription et désinscription.
- [ ] Créer un formulaire de contact relié à l’adresse officielle.
- [ ] Personnaliser les aperçus LinkedIn selon le contenu partagé.
- [ ] Générer un sitemap XML.
- [ ] Améliorer le référencement scientifique des publications et des profils.
- [ ] Mesurer la fréquentation dans le respect de la vie privée.
- [ ] Permettre l’installation du site comme application web progressive (PWA).

### Qualité et production

- [ ] Réaliser un audit d’accessibilité RGAA et suivre les corrections.
- [ ] Mesurer et améliorer les performances avec Lighthouse.
- [ ] Finaliser les mentions légales et la politique de confidentialité.
- [ ] Compléter les tests automatisés à chaque nouveau parcours.
- [ ] Surveiller la disponibilité du site.
- [ ] Automatiser le déploiement avec GitHub Actions après validation de l’hébergement.
- [ ] Préparer un environnement de préproduction distinct de la production.
- [ ] Compléter la documentation de reprise pour les futurs stagiaires.

## Documents de référence

- [Provenance et limites des données](DONNEES.md)
- [Intégrations et services externes](INTEGRATIONS.md)
- [Tests et contrôles](TESTS.md)
- [Déploiement et transfert](DEPLOIEMENT.md)
