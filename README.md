# FDNum

Prototype de stage L3 pour la Fédération Nationale du Droit du Numérique. [Voir l’accueil](docs/captures/1440.png) · [Version mobile](docs/captures/390.png).

Le site s’ouvre en mode clair, même si le système utilise le mode sombre. Le bouton lune/soleil mémorise le choix dans le navigateur.

## Portail scientifique

- [Annuaire](http://localhost:3000/annuaire) et [structures](http://localhost:3000/structures) — 103 profils numérotés, dont 95 dans la sélection France. Les affiliations ne prouvent aucune adhésion.
- [Formations](http://localhost:3000/formations) — carte métropolitaine et filtre pour toutes les zones, 99 entrées.
- [Recherche](http://localhost:3000/recherche), [bibliographie](http://localhost:3000/bibliographie) et [veille](http://localhost:3000/ressources) — 138 références et 40 sources à contrôler.
- [Agenda](http://localhost:3000/evenements) — rencontres, soutenances, appels, recrutements et projet de concours.

Consulter [la provenance et les limites des données](docs/DONNEES.md) avant toute diffusion. L’aperçu nominatif est réservé à un poste de travail isolé. Ne jamais le brancher au tunnel public.

## Mettre à jour le site

### 1. Windows — tester et envoyer sur GitHub

Dans PowerShell, depuis le compte de développement sur la branche `main`. Vérifier les fichiers listés avant de valider. Ne jamais ajouter de secret, de jeton Cloudflare ou de fichier `.env`.

```powershell
Set-Location "$HOME\Projets\fdNum" -ErrorAction Stop
git status --short --branch
npm test
if ($LASTEXITCODE -ne 0) { throw "Échec des tests" }
git add -- README.md docs frontend public src views tests data package.json package-lock.json Dockerfile compose.yaml tsconfig.json .dockerignore .gitignore .env.example
git diff --cached --stat
```

Après vérification, adapter le message du commit.

```powershell
git commit -m "Mise à jour du site FDNum"
if ($LASTEXITCODE -ne 0) { throw "Commit non créé" }
git push origin main
```

### 2. Ubuntu — déployer depuis GitHub

Une fois le push réussi, copier ce bloc dans le terminal SSH du serveur, connecté avec le compte propriétaire du dépôt. Si les changements sont déjà sur GitHub, commencer ici.

```bash
cd ~/Projets/fdNum &&
git pull --ff-only origin main &&
sudo docker compose up -d --build --wait &&
sudo docker compose ps &&
curl -fsS "http://127.0.0.1:3131/health"
```

Résultat attendu : `healthy` et `{"status":"ok"}`. Le port 3131 correspond à cette installation. Adapter la commande si `PORT` change. Le fichier `.env` du serveur est conservé. Le connecteur Cloudflare tourne séparément et ne nécessite aucun redémarrage pour une mise à jour du site.

### 3. Vérifier le site public depuis Windows

```powershell
curl.exe -fsS https://fdnum.encresole.dev/health
Start-Process "https://fdnum.encresole.dev/"
```

Recharger avec Ctrl + F5 si une ancienne version reste visible.

### Diagnostic sur Ubuntu

```bash
cd ~/Projets/fdNum
git status --short --branch
sudo docker compose ps
sudo docker compose logs --tail 50 web
sudo docker logs --tail 20 cloudflared-fdnum
```

Si Git refuse la mise à jour, examiner les changements locaux avant de continuer. Si la vérification locale réussit mais que le site public reste indisponible, contrôler le tunnel et le DNS. Masquer les identifiants avant tout partage de journaux.

## Démarrage en local

Depuis la racine avec Node 24 et npm, lancer `npm ci`, puis `npm run dev`. Ouvrir http://localhost:3000. Pour modifier la configuration, copier .env.example en .env avant le lancement. Le prototype fonctionne sans compte externe.

- `npm run build` compile les deux projets TypeScript et le SCSS.
- `npm start` lance les fichiers compilés. Relancer le build après modification TS ou SCSS.
- `npm test` recompile puis vérifie les services et routes HTTP.
- `node tests/browser.cjs` utilise Chrome installé et le serveur actif pour les parcours et captures. Aligner PORT dans les deux terminaux.
- `docker compose up -d --build --wait` est une alternative au serveur local. Ne pas utiliser deux fois le même port.

## Reprise

Lire [l’analyse](docs/ANALYSE_PROJET.md), [le logo](docs/LOGO.md), [le design](docs/DESIGN_SYSTEM.md), [l’architecture](docs/ARCHITECTURE.md), [les intégrations](docs/INTEGRATIONS.md), [les contrôles](docs/TESTS.md), [le déploiement](docs/DEPLOIEMENT.md) et [les suites](docs/ROADMAP.md).

Les actualités et événements locaux sont fictifs. Les annuaires et références proviennent des documents de travail reçus. Ne pas publier sans validation éditoriale. Les fichiers graphiques de la FDNum ne sont pas couverts par la licence du code.
