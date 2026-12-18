# Intégrations

Le cahier des charges mentionne les réseaux sociaux comme supports graphiques. Il ne désigne ni source RSS ni compte LinkedIn. Laisser les variables vides tant que la fédération n’a pas confirmé les cibles et les droits de diffusion.

## Contenus

Le fichier local de confiance `data/demo.json` contient des exemples fictifs. L’interface `ContentProvider` de `src/services/content.ts` est le contrat à implémenter pour un CMS. Conserver des identifiants stables, des dates ISO, des champs en texte simple, des URL HTTPS validées et la distinction entre informations de démonstration et publications validées. Faire valider les profils, les autorisations de publication et les mentions de démonstration avant le remplacement des données.

## Veille

1. Obtenir les adresses directes des flux RSS 2.0 UTF-8, les conditions de reprise des extraits et la fréquence de consultation autorisée. Configurer uniquement des serveurs publics de confiance, jamais des URL fournies par les visiteurs. Restreindre les sorties réseau aux hôtes retenus en production.
2. Renseigner `RSS_URLS` avec les URL HTTPS séparées par une virgule, sans identifiants ni secrets. Régler `RSS_INTERVAL_MINUTES` entre 5 et 1440 (60 par défaut). Redémarrer le service.
3. Vérifier la première collecte et les liens sur la page des actualités. Les données de démonstration restent visibles jusqu’au premier résultat exploitable. Un échec est signalé par le numéro de source dans les journaux. Le dernier lot valide de cette source reste en mémoire jusqu’au redémarrage.

La collecte démarre côté serveur, puis attend l’intervalle choisi après chaque cycle. Chaque réponse est limitée à 8 secondes et 2 Mo, sans redirection ni DTD. Les 100 premiers éléments par flux sont examinés. Titre, lien HTTPS et date de publication lisible sont requis. Les extraits sont réduits à du texte. La date affichable est le jour UTC. Les liens sans fragments ni paramètres utm_ servent au dédoublonnage, avec priorité à la date la plus récente. Le champ image est facultatif. Valider les droits et la politique de chargement externe avant toute reprise d’image. Atom n’est pas pris en charge.

## LinkedIn

`LINKEDIN_URL` active uniquement un lien HTTPS sur linkedin.com ou www.linkedin.com. Choisir la page de l’organisation (`/company/identifiant`), le groupe de discussion (`/groups/identifiant`) ou, seulement sur demande expresse, le profil personnel (`/in/identifiant`). Ces cibles ont des propriétaires et des publics différents. Une URL non reconnue laisse le lien désactivé.

La lecture de publications et la publication automatique sont deux projets distincts. Aucune synchronisation et aucun scraping. Avant de développer l’un de ces usages dans `src/services/linkedin.ts`, vérifier que le produit officiel couvre la cible, notamment pour un groupe. Identifier le responsable du compte, enregistrer une application, obtenir l’accès au produit, confirmer les rôles et les permissions de lecture ou d’écriture, configurer la redirection OAuth et conserver les jetons uniquement côté serveur. Prévoir révocation, expiration et validation éditoriale des envois. Voir le [guide LinkedIn Community Management](https://learn.microsoft.com/en-us/linkedin/marketing/community-management/community-management-api-migration-guide).
