# Les solutions de NestJS Open

Une solution par partie du cours, dans `partie-N/`. Essaie d'abord les exercices : une solution lue trop tôt n'apprend pas grand-chose.

Depuis ton projet (branche `main`), tu n'as pas besoin de changer de branche :

```bash
npm run solution 5     # copie la solution de la partie 5 dans solutions/partie-5/ (de 1 à 11)
npm run reprendre 6    # commence la partie 6 avec la solution de la partie 5
```

## Corriger une solution (pour qui maintient le cours)

Depuis la branche `main`, ouvre cette branche dans le dossier `solutions/`, ignoré par Git :

```bash
git fetch origin solutions
git worktree add solutions solutions
npm run verifier:solutions 5
```

Puis enregistre et pousse depuis `solutions/`. Si un changement touche à la fois les tests et une solution, pousse la solution en premier : la CI de `main` vérifie les solutions publiées.
