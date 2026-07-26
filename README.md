# Nour Coloriage

Un jeu de coloriage ludique et fluide pour enfants, avec un système de récompenses au choix.

## Fonctionnalités

- **165+ images à colorier** : animaux, personnages (Stitch, Spider-Man, Superman), gâteaux, paysages, véhicules, et plus
- **Stitch en 6 couleurs** différentes
- **13 images avec photos réelles** en référence (chat, chien, papillon, baleine, etc.)
- **Système de points** : l'enfant gagne des points à chaque coloriage terminé
- **Boutique de récompenses** : l'enfant choisit sa récompense selon ses points
  - Petits lots : bonbons, fleurs, glaces (20-55 pts)
  - Lots moyens : jouets, gâteaux, animaux (80-180 pts)
  - Gros lots : 5 minutes de YouTube, cadeau surprise (250-350 pts)
- **Prénom du joueur** : l'enfant écrit son prénom, affiché dans le menu et l'écran de fin
- **Remise à zéro** : bouton pour tout effacer et recommencer
- **Sauvegarde locale** : tous les progrès sont sauvegardés automatiquement

## Technologies

- React 18 + TypeScript
- Vite 5
- Tailwind CSS 3
- Lucide React (icônes)

## Développement

```bash
npm install
npm run dev
```

## Build

```bash
npm run build      # Build de production -> dist/
npm run preview    # Prévisualiser le build
npm run typecheck  # Vérification des types
npm run lint       # Lint
```

## Déploiement

### GitHub

1. Créez un dépôt sur GitHub
2. Poussez le code : `git push origin main`
3. Les workflows GitHub Actions se trouvent dans `.github/workflows/`
   - `ci.yml` : lint, typecheck et build à chaque push/PR
   - `deploy.yml` : déploiement automatique sur Cloudflare Pages

### Cloudflare Pages

#### Option 1 : Déploiement automatique via GitHub Actions

1. Créez un projet sur [Cloudflare Pages](https://pages.cloudflare.com) nommé `nour-coloriage`
2. Dans votre dépôt GitHub, ajoutez les secrets suivants (Settings > Secrets and variables > Actions) :
   - `CLOUDFLARE_API_TOKEN` : token API Cloudflare (Dashboard > My Profile > API Tokens)
   - `CLOUDFLARE_ACCOUNT_ID` : votre Account ID (Dashboard sidebar)
3. À chaque push sur `main`, le workflow déploie automatiquement

#### Option 2 : Déploiement direct via Cloudflare Pages

1. Connectez votre dépôt GitHub à Cloudflare Pages
2. Configuration :
   - **Framework preset** : Vite
   - **Build command** : `npm run build`
   - **Build output directory** : `dist`
   - **Node version** : 20

#### Option 3 : Déploiement manuel avec Wrangler

```bash
npm run build
npx wrangler pages deploy dist --project-name=nour-coloriage
```

## Licence

MIT
