# MASREFLIX

Frontend-only movie discovery app (React + Vite + Tailwind + React Router + Axios). No backend.

**Live demo:** https://m0hamed1hatem7.github.io/masreflix/

## Setup
```bash
npm install
cp .env.example .env   # optional: add VITE_TMDB_API_KEY; blank runs on demo data
npm run dev
npm run build
```

## Conventions
- Colors are tokens (`bg`, `surface`, `raised`, `field`, `line`, `ink`, `muted`, `primary`, `primary-hover`, `on-primary`, `success`, `danger`, `tier-*`) defined in `src/styles/index.css`. No raw hex in components.
- Dark is the reference theme; light is a derived counterpart. Both use the same class names.
- Display type is Bebas Neue (`font-display`) and body/UI type is Manrope (`font-sans`), loaded in `index.html`.
- All browser storage access goes through `src/services/storageService.js` (`storage` for local, `sessionStore` for tab-only sessions).
- Pages consume the normalized `MovieSummary` shape only, never raw TMDB data.
- Only `router.jsx` and `providers.jsx` are shared edit points.

## Status
All milestones are complete: setup, design system, data layer, Home, Movie Details, Discover, Watchlist, Tier List, Game, Support, Terms, Privacy, and demo sign-in/sign-up. The Figma redesign is applied across every screen, including the Home/Support FAQ accordion and the auth screens. See "Auth" below for the deliberately limited scope of accounts.

## Data
- `movieService` is the only API the UI uses. Without `VITE_TMDB_API_KEY`, or when TMDB fails, it serves the demo dataset (`src/data/demoMovies.js`, fictional titles with generated art). A dev-only banner shows when demo data is active.
- A single response never mixes TMDB and demo data.
- Experimental and Nature tags have no TMDB genre. They only filter demo data, and live mode reports them as `unsupportedTags`.
- In live mode, title search plus tags filters only the current page (`partial: true`).

Auth is a frontend-only demo: the name and email are kept in browser storage (local for “Remember me”, otherwise tab-only), no password is ever stored or sent, and it is not secure.
A TMDB key placed in `.env` is visible in the built client bundle.

## Deploy

GitHub Pages project site, deployed by `.github/workflows/deploy.yml` on every push to `main`.

- `vite.config.js` sets `base: '/masreflix/'` and `src/app/router.jsx` uses `import.meta.env.BASE_URL` as the router basename, so the app works under the project path.
- The workflow copies `dist/index.html` to `dist/404.html` so GitHub Pages serves the SPA shell for deep links.
- `VITE_TMDB_API_KEY` is stored as a repository secret and injected during `npm run build`. Because it is compiled into the public bundle, use a TMDB key dedicated to this project so it can be revoked independently.
- Pages must be enabled with the **GitHub Actions** source (Settings → Pages → Build and deployment).

