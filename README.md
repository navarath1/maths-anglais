# MATHS-ANGLAIS — projet de démarrage

Ce dépôt est un **prototype de démarrage**, pas une plateforme prête à accueillir de vrais élèves.

## Prérequis
- Node.js (version LTS)
- npm

## Démarrer le site web
Depuis un terminal ouvert dans le dossier `apps/web` :
```bash
npm install
npm run dev
```
Puis ouvrir http://localhost:3000

## Structure
- `apps/web` : première interface web Next.js
- `apps/mobile` : point de départ Expo pour Android
- `packages/shared` : textes et constantes partagés
- `supabase/migrations` : schéma SQL initial à compléter et sécuriser avant tout usage réel

## Important
Ne placez jamais une clé `service_role` Supabase dans le code du navigateur ou de l'application mobile.
Avant d'accueillir des mineurs ou de vrais utilisateurs, compléter les règles de sécurité, consentements parentaux, tests, sauvegardes et conformité légale.
