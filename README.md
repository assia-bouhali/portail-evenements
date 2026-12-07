# Portail des événements

Mini-projet 7 du module **Cloud Computing** : un portail d'événements (séminaires, workshops, hackathons) publié sur **Azure Static Web Apps (plan Free)** avec une chaîne **CI/CD GitHub Actions**.

| | |
|---|---|
| **Production** | https://orange-stone-07461420f.4.azurestaticapps.net |
| **Preview** | une URL est créée automatiquement pour chaque pull request (commentée par le bot dans la PR) |
| **Hébergement** | Azure Static Web Apps, plan Free, région East US 2 |
| **CI/CD** | GitHub Actions : `test` → `deploy`, puis `close preview` à la fermeture de la PR |

## Ce que le projet démontre
1. **Une pull request crée une URL de prévisualisation** : la production n'est modifiée qu'après le merge.
2. **Un test en échec bloque la publication** : le job `deploy` dépend du job `test` (`needs: test`) et la branche `main` exige que `test` passe.
3. **La fusion d'une version validée déclenche le déploiement en production.**

## Architecture
```
 Développeur ──push──► branche ──Pull Request──► GitHub Actions
                                                   1. test   (npm ci + npm test)
                                                   2. deploy (seulement si test ✅)
                                                        │
                        ┌───────────────────────────────┴───────────────┐
                 PR ouverte                                       merge dans main
                        ▼                                                 ▼
     Azure Static Web Apps : environnement de preview     Azure Static Web Apps : production
     (supprimé automatiquement à la fermeture de la PR)
```

## Règles de la branche `main`
- Pas de push direct : tout passe par une **pull request**.
- **1 approbation** obligatoire.
- Le check **`test`** doit être ✅ avant le merge.

## Structure
```
src/                        site publié sur Azure (app_location)
  index.html                liste des événements + filtres (catégorie, période, recherche)
  event.html                détail d'un événement (event.html?id=1)
  404.html                  page « introuvable »
  staticwebapp.config.json  page 404 et en-têtes de sécurité
  css/style.css
  js/utils.js               fonctions testées (dates, filtres, tri, recherche)
  js/app.js                 affichage de la liste
  js/event.js               affichage du détail
  data/events.json          les données des événements
  images/                   affiches
tests/
  utils.test.js             tests unitaires de utils.js
  events.test.js            validation de events.json
.github/
  workflows/                workflow CI/CD
  pull_request_template.md  modèle de description des PR
```

## Lancer en local
Prérequis : Node.js 20 ou plus.
```bash
npm install
npm test        # lance les 16 tests
npm start       # site sur http://localhost:3000
```

## Ajouter un événement
1. Créer une branche : `git checkout -b feature/nouvel-evenement`
2. Ajouter l'affiche dans `src/images/` et l'événement dans `src/data/events.json`.
   Champs obligatoires : `id`, `titre`, `categorie`, `date` (format `YYYY-MM-DD`), `lieu`, `description`, `image`.
   Champs optionnels : `dateFin`, `heure`, `intervenant`, `organisateur`, `recurrence`.
3. Lancer `npm test`, puis pousser la branche et ouvrir une pull request.
4. Vérifier le rendu sur l'URL de preview, faire approuver, puis merger.

## Équipe
| Rôle | Membre | GitHub |
|---|---|---|
| P1 : Cloud / Azure | Assia Bouhali | [assia-bouhali](https://github.com/assia-bouhali) |
| P2 : Développement front | Fairouz Altrach | [fairouza2](https://github.com/fairouza2) |
| P3 : Tests / Qualité | Sara Elgad | [saraelgad32](https://github.com/saraelgad32) |
| P4 : CI/CD / GitHub | Aya Baali | [Aya-Baali](https://github.com/Aya-Baali) |
