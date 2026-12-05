# MASREFLIX

Movie discovery app: React + Vite + Tailwind + React Router + Axios on the frontend, with a small Express + Prisma + SQLite auth API in `server/`.

**Live demo:** https://m0hamed1hatem7.github.io/masreflix/

## Setup
```bash
# frontend
npm install
cp .env.example .env   # optional: add VITE_TMDB_API_KEY; blank runs on demo data
npm run dev            # or: npm run dev:all to start the API too

# backend (first time)
cd server
npm install
cp .env.example .env   # set JWT_SECRET (32+ chars)
npx prisma migrate dev --name init
npm run dev            # http://localhost:3001
```
`npm run dev` proxies `/api` to the API. Set `VITE_API_BASE_URL` only when the API is on a different origin (production).

```bash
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
All milestones are complete: setup, design system, data layer, Home, Movie Details, Discover, Watchlist, Tier List, Game, Support, Terms, Privacy, and real sign-in/sign-up. The Figma redesign is applied across every screen, including the Home/Support FAQ accordion and the auth screens.

## Data
- `movieService` is the only API the UI uses. Without `VITE_TMDB_API_KEY`, or when TMDB fails, it serves the demo dataset (`src/data/demoMovies.js`, fictional titles with generated art). A dev-only banner shows when demo data is active.
- A single response never mixes TMDB and demo data.
- Experimental and Nature tags have no TMDB genre. They only filter demo data, and live mode reports them as `unsupportedTags`.
- In live mode, title search plus tags filters only the current page (`partial: true`).

## Auth
Signup and login are handled by the Express API (`server/`). Passwords are hashed with bcrypt and never stored in the browser. The API returns a JWT (24-hour expiry) that the client sends as `Authorization: Bearer`; `remember` controls whether it is kept in `localStorage` or `sessionStorage`.

A legacy local profile (name/email only) is still shown after upgrading, but it is flagged with a "Local session" banner and header pill. It is never treated as a server account: sign in or create an account to replace it. If the API is unreachable, login shows an error instead of creating a fake session.

Tradeoffs of the Bearer approach: a 24-hour token means a daily sign-in, JWTs are stateless (revocation relies on the `tokenVersion` column), and a token stored in the browser is readable by JS if an XSS hole appears. The app renders no raw HTML.

A TMDB key placed in `.env` is visible in the built client bundle (TMDB still runs client-side).

## Deploy

GitHub Pages project site, deployed by `.github/workflows/deploy.yml` on every push to `main`.

- `vite.config.js` sets `base: '/masreflix/'` and `src/app/router.jsx` uses `import.meta.env.BASE_URL` as the router basename, so the app works under the project path.
- The workflow copies `dist/index.html` to `dist/404.html` so GitHub Pages serves the SPA shell for deep links.
- `VITE_TMDB_API_KEY` is stored as a repository secret and injected during `npm run build`. Because it is compiled into the public bundle, use a TMDB key dedicated to this project so it can be revoked independently.
- `VITE_API_BASE_URL` is a repository secret pointing at the deployed Express API; it is baked into the auth client at build time.
- Note: the API uses SQLite. Render's free filesystem is ephemeral, so a production deploy needs a persistent disk, a different host, or a Postgres switch.
- Pages must be enabled with the **GitHub Actions** source (Settings → Pages → Build and deployment).

