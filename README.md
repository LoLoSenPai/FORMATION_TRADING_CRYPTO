# Crypto Builder Trading

MVP Next.js d'une formation interactive au trading crypto pour débutants techniques et builders.

Le produit aide à comprendre les concepts essentiels du trading crypto un par un, avec des explications courtes, des graphiques pédagogiques mockés, des mini quiz et une progression locale. Ce n'est pas un bot de trading, ce n'est pas un dashboard financier temps réel et ce n'est pas une promesse de gains.

## Positionnement

Apprendre le trading crypto comme un builder : comprendre les signaux, les tester, et construire son propre système avec l'IA.

## Fonctionnalités

- Landing page orientée produit pédagogique
- Page de modules avec progression globale
- Pages de leçon dynamiques via App Router
- 10 modules disponibles :
  - Tendance
  - Volatilité
  - Volume
  - Supports / résistances
  - Funding
  - Open Interest
  - Liquidations
  - Risk management
  - Backtest
  - Construire un bot sans tomber dans l'overfit
- Graphiques pédagogiques avec données fictives
- Bougies rouges/vertes pour les prix et lignes dédiées aux indicateurs
- Mini quiz de 3 questions par module
- Progression persistée en `localStorage`
- Interface dark, responsive, sans authentification

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- lightweight-charts
- lucide-react

## Lancer le projet

```bash
npm install
npm run dev
```

Puis ouvrir :

```text
http://localhost:3000
```

## Vérification

```bash
npm run typecheck
npm run build
```

## Architecture

```text
app/
  page.tsx
  modules/
    page.tsx
    [slug]/page.tsx
components/
  charts/
  lesson/
data/
  modules.ts
lib/
  progress.ts
types/
  modules.ts
```

## Ce que ce MVP démontre

- Structuration d'un produit pédagogique extensible
- Routing dynamique avec Next.js App Router
- Gestion d'état locale côté client
- Intégration de graphiques financiers sans donnée externe
- UX progressive : contenu court, quiz, progression visible
- Séparation claire entre contenu, types, composants et logique locale

## Roadmap

- Ajouter un mini dashboard pédagogique
- Ajouter un mode sandbox pour tester une règle simple
- Ajouter des exercices de lecture de chart
- Ajouter un mode révision des erreurs de quiz
- Ajouter un export de progression local
- Brancher plus tard des données réelles en lecture seule, sans exécution d'ordres

## Disclaimer

Projet éducatif uniquement. Les données affichées sont mockées et ne doivent pas être utilisées pour prendre des décisions financières.
