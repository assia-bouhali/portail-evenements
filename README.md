# Portail des événements

Mini-projet 7 du module Cloud Computing : un portail d'événements (séminaires, workshops, hackathons) publié sur **Azure Static Web Apps (Free)** avec une chaîne **CI/CD GitHub Actions**.

- **Production :** _URL à ajouter après la création de la Static Web App_
- **Preview :** une URL est créée automatiquement pour chaque pull request

## Ce que le projet démontre
1. Une pull request crée une URL de prévisualisation.
2. Un test en échec bloque la publication.
3. La fusion d'une version validée déclenche le déploiement en production.

## Structure
```
src/                  site publié sur Azure (app_location)
  index.html          liste des événements + filtres
  event.html          détail d'un événement (event.html?id=1)
  css/style.css
  js/utils.js         fonctions testées (filtres, tri, dates)
  js/app.js           affichage de la liste
  js/event.js         affichage du détail
  data/events.json    les données des événements
  images/             affiches
tests/
  utils.test.js       tests unitaires de utils.js
  events.test.js      validation de events.json
.github/workflows/   workflow CI/CD (créé par Azure, modifié par P4)
```

## Lancer en local
```bash
npm install
npm test        # lance les tests
npm start       # site sur http://localhost:3000
```

## Ajouter un événement
1. Créer une branche : `git checkout -b feature/nouvel-evenement`
2. Ajouter l'affiche dans `src/images/` et l'événement dans `src/data/events.json`
   (champs obligatoires : `id`, `titre`, `categorie`, `date` au format `YYYY-MM-DD`, `lieu`, `description`, `image`)
3. `npm test`, puis pousser la branche et ouvrir une pull request.

## Équipe
| Rôle | Membre |
|---|---|
| P1 : Cloud / Azure | |
| P2 : Développement front | |
| P3 : Tests / Qualité | |
| P4 : CI/CD / GitHub | |
