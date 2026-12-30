# Portfolio

Portfolio personnel développé avec **React, TypeScript et Vite**. Ce projet a pour objectif de présenter mon profil, mes compétences, mon parcours et mes réalisations à travers une interface moderne, responsive et accessible.

Le projet est conçu pour être maintenable, performant et facilement déployable sur GitHub Pages.

> 🚧 Projet en cours de développement.

## Fonctionnalités

- **Présentation personnelle** : présentation, parcours et expériences.
- **Projets** : mise en avant des réalisations et des technologies utilisées.
- **Compétences** : présentation des compétences techniques.
- **Navigation multipage** : navigation fluide avec React Router.
- **Thème clair et sombre** : prise en charge des préférences système et mémorisation du choix utilisateur.
- **Responsive design** : interface adaptée aux ordinateurs, tablettes et mobiles.
- **Animations** : interactions et transitions avec Motion.
- **Accessibilité** : attention portée à la navigation clavier et aux bonnes pratiques d'accessibilité.

## Stack technique

### Frontend

| Technologie                                   | Utilisation                             |
| --------------------------------------------- | --------------------------------------- |
| [React](https://react.dev/)                   | Construction de l'interface utilisateur |
| [TypeScript](https://www.typescriptlang.org/) | Typage statique                         |
| [Vite](https://vite.dev/)                     | Serveur de développement et compilation |
| [Tailwind CSS 4](https://tailwindcss.com/)    | Styles et responsive design             |
| [React Router](https://reactrouter.com/)      | Gestion de la navigation                |
| [Lucide React](https://lucide.dev/)           | Icônes                                  |
| [Motion](https://motion.dev/)                 | Animations et transitions               |

### Développement et qualité du code

| Technologie                                                                             | Utilisation                            |
| --------------------------------------------------------------------------------------- | -------------------------------------- |
| [Bun](https://bun.sh/)                                                                  | Runtime et gestionnaire de dépendances |
| [Oxlint](https://oxc.rs/docs/guide/usage/linter.html)                                   | Analyse statique et linting            |
| [Prettier](https://prettier.io/)                                                        | Formatage du code                      |
| [Prettier Tailwind Plugin](https://github.com/tailwindlabs/prettier-plugin-tailwindcss) | Tri automatique des classes Tailwind   |
| [TypeScript](https://www.typescriptlang.org/)                                           | Vérification des types                 |

### Tests

| Technologie                                                                            | Utilisation                             |
| -------------------------------------------------------------------------------------- | --------------------------------------- |
| [Vitest](https://vitest.dev/)                                                          | Tests unitaires                         |
| [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) | Tests des composants React              |
| [Testing Library Jest DOM](https://github.com/testing-library/jest-dom)                | Assertions DOM                          |
| [Testing Library User Event](https://testing-library.com/docs/user-event/intro/)       | Simulation des interactions utilisateur |
| [jsdom](https://github.com/jsdom/jsdom)                                                | Environnement DOM simulé                |

### Hébergement et CI/CD

- **GitHub** : hébergement du code source.
- **GitHub Pages** : hébergement du portfolio.
- **GitHub Actions** : intégration continue et déploiement automatique.
- **Dependabot** : surveillance et mises à jour des dépendances.

## Prérequis

- [Git](https://git-scm.com/)
- [Bun](https://bun.sh/), dans une version compatible avec celle déclarée dans `package.json`.
- Un éditeur de code compatible TypeScript. [WebStorm](https://www.jetbrains.com/webstorm/) est utilisé pour le développement de ce projet.

Pour vérifier les installations :

```bash
git --version
bun --version
```

## Installation

### 1. Cloner le repository

```bash
git clone https://github.com/saumons/portefolio.git
```

### 2. Accéder au projet

```bash
cd portefolio
```

### 3. Installer les dépendances

```bash
bun install --frozen-lockfile
```

L'utilisation de `--frozen-lockfile` garantit que les dépendances installées correspondent au fichier `bun.lock`.

### 4. Lancer le serveur de développement

```bash
bun run dev
```

Le serveur de développement Vite sera accessible à l'adresse :

`http://localhost:5173`

## Scripts disponibles

Les commandes suivantes sont définies dans `package.json` :

| Commande               | Description                                                  |
| ---------------------- | ------------------------------------------------------------ |
| `bun run dev`          | Démarre le serveur de développement                          |
| `bun run build`        | Vérifie TypeScript et compile le projet                      |
| `bun run preview`      | Prévisualise le build de production                          |
| `bun run lint`         | Analyse le code avec Oxlint                                  |
| `bun run lint:fix`     | Corrige automatiquement les problèmes corrigibles par Oxlint |
| `bun run format`       | Formate les fichiers avec Prettier                           |
| `bun run format:check` | Vérifie le formatage sans modifier les fichiers              |
| `bun run typecheck`    | Vérifie les types TypeScript                                 |
| `bun run test`         | Lance Vitest en mode watch                                   |
| `bun run test:run`     | Exécute les tests une seule fois                             |
| `bun run check`        | Exécute les vérifications qualité regroupées                 |

## Tests

Les tests unitaires sont réalisés avec Vitest et React Testing Library.

Ils sont organisés au plus près des composants et fonctionnalités testés.

Exemple :

```text
src/
├── components/
│   └── Navbar/
│       ├── Navbar.tsx
│       └── Navbar.test.tsx
│
├── contexts/
│   ├── ThemeContext.tsx
│   └── ThemeContext.test.tsx
│
└── test/
    └── setup.ts
```

Pour lancer les tests en mode interactif :

```bash
bun run test
```

Pour exécuter tous les tests une seule fois :

```bash
bun run test:run
```

## CI/CD

Le projet utilise GitHub Actions pour automatiser les vérifications et le déploiement.

### Intégration continue (CI)

À chaque push, quelle que soit la branche, ainsi qu'à chaque Pull Request, les vérifications suivantes sont exécutées :

1. Installation des dépendances avec Bun.
2. Analyse statique du code avec Oxlint.
3. Vérification du formatage avec Prettier.
4. Exécution des tests unitaires avec Vitest.
5. Vérification TypeScript et compilation de production avec Vite.

Une erreur lors de ces étapes entraîne l'échec du pipeline.

### Déploiement continu (CD)

Le déploiement sur GitHub Pages est déclenché uniquement après la réussite de la CI sur la branche principale `master`.

Les branches de développement et les Pull Requests ne déclenchent pas de déploiement en production.

## Architecture du projet

Organisation générale des sources :

```text
portfolio/
├── .github/
│   └── workflows/
│       └── ci-cd.yml
│
├── public/
│   ├── images/
│   ├── favicon.svg
│   └── cv.pdf
│
├── src/
│   ├── assets/
│   ├── components/
│   │   └── ui/
│   ├── contexts/
│   ├── data/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── sections/
│   ├── test/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── .gitignore
├── .prettierrc.json
├── .prettierignore
├── .oxlintrc.json
├── bun.lock
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

## Conventions de développement

Quelques principes sont appliqués pour maintenir une base de code cohérente :

- Utilisation de TypeScript avec typage strict.
- Composants React fonctionnels.
- Séparation des responsabilités.
- Réutilisation des composants lorsque cela apporte une réelle valeur.
- Respect des conventions de nommage.
- Formatage homogène avec Prettier.
- Analyse statique avec Oxlint.
- Tests des fonctionnalités importantes.
- Absence de secrets ou de données sensibles dans le repository.

## Licence

Le projet est distribué sous la licence définie dans le fichier `LICENSE` du repository.

---

**Développé avec React, TypeScript et Bun.**
