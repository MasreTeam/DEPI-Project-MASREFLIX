# masreflix — Upgrade Log

Chronological record of the dependency upgrade. One stage per commit where possible.
Reference plan: `C:\Users\compumarts\.opencode\plan\masreflix-upgrade-plan.md`

---

## Stage 0 — Baseline (2026-12-05)

Environment:
- Node v24.19.0
- npm 11.17.0
- Git repo: yes (branch state: 2 commits, `a410f05 ci: update Pages workflow actions and Node version`)

Command:

```
npm.cmd run build
```

Result (pass):

```
vite v5.4.21 building for production...
✓ 167 modules transformed.
dist/index.html                 0.96 kB │ gzip:  0.54 kB
dist/assets/index-BL2PDpq-.css 31.88 kB │ gzip:  6.57 kB
dist/assets/index-CUJss2Qo.js 354.35 kB │ gzip: 116.05 kB
✓ built in 3.70s
```

Notes:
- Pre-existing uncommitted edits were present in 5 files before the upgrade started:
  `AppHeader.jsx`, `MovieCard.jsx`, `DiscoverPage.jsx`, `TierMovie.jsx`, `WatchlistPage.jsx`.
  These are the user's own changes and are preserved untouched.
- Baseline reference: `dist/` output above; visual checks are manual (both themes).

Status: complete.

---

## Stage 1 — axios 1.22.0 (2026-12-05)

Command:

```
npm.cmd i axios@^1.22.0
```

Result: `removed 1 package, changed 2 packages, audited 154 packages`.
Build (pass):

```
vite v5.4.21 building for production...
✓ 171 modules transformed.
dist/assets/index-BL2PDpq-.css 31.88 kB │ gzip:  6.57 kB
dist/assets/index-BqYoaymr.js 363.01 kB │ gzip: 119.18 kB
✓ built in 2.57s
```

Code changes: none. `src/services/tmdbClient.js` uses a single `axios.create({ baseURL, timeout, headers, params })`; no interceptors or error classes.

Notes:
- JS bundle grew 354.35 → 363.01 kB (+2.4%), CSS unchanged.
- npm reports `5 vulnerabilities (3 moderate, 2 high)` in the current tree. These come from the old Vite 5 / Tailwind 3 toolchain and are expected to be addressed by stages 2 and 5; re-check with `npm audit` at the end.

Status: complete.

---

## Stage 2 — Vite 8.4.1 + @vitejs/plugin-react 6.3.1 (2026-12-05)

Command (installed together — plugin-react 6 peer-requires `vite ^8`):

```
npm.cmd i -D vite@^8.4.1 @vitejs/plugin-react@^6.3.1
```

Result: `added 8 packages, removed 38 packages, changed 5 packages, audited 124 packages`.
Build (pass):

```
vite v8.4.1 building client environment for production...
✓ 155 modules transformed.
dist/index.html                 0.95 kB │ gzip:   0.53 kB
dist/assets/index-DaQ2hZHK.css 30.25 kB │ gzip:   6.59 kB
dist/assets/index-giSPakzh.js 359.73 kB │ gzip: 116.36 kB
✓ built in 1.43s
```

Preview smoke test (pass):

```
GET http://localhost:4173/masreflix/ → 200, 958 bytes
```

Code changes: none. `vite.config.js` untouched (`react()` plugin + `base: '/masreflix/'` are v8-compatible).

Notes:
- Vite 8 uses Rolldown: build time 2.57s → 1.43s; module count 171 → 155.
- npm printed EPERM cleanup warnings for stale `@esbuild` / `@rollup` binaries (locked by the OS). The install itself completed successfully and the build is green.
Status: complete.

---

## Stage 3 — React 19.3.1 (2026-12-05)

Command:

```
npm.cmd i react@^19.3.1 react-dom@^19.3.1
```

Final installed tree (`npm.cmd ls react react-dom react-router-dom`):

```
├─┬ react-dom@19.3.1
│ └── react@19.3.1 deduped
├─┬ react-router-dom@6.30.6
│ ├── react-dom@19.3.1 deduped
│ ├─┬ react-router@6.30.6
│ │ └── react@19.3.1 deduped
│ └── react@19.3.1 deduped
└── react@19.3.1
```

Build (pass):

```
vite v8.4.1 building client environment for production...
✓ 156 modules transformed.
dist/assets/index-DaQ2hZHK.css 30.25 kB │ gzip:   6.59 kB
dist/assets/index-DZzVBV6l.js 438.76 kB │ gzip: 139.10 kB
✓ built in 1.24s
```

Code changes: none.

Notes:
- npm printed a transient `ERESOLVE overriding peer dependency` warning while resolving against the outgoing `react-dom@18.3.1`; the final tree is clean (`react`/`react-dom` 19.3.1 deduped). `react-router-dom@6.30.6` accepts `react-dom >=16.8`.
- Bundle grew 359.73 → 438.76 kB (+22%), gzip 116.36 → 139.10 kB. This is the React 19 production runtime, which is larger than 18.3 — expected, not a regression in the app code.
- `useId` (used by `Input`/`PasswordInput`) changed its generated prefix format in React 19. IDs are only used as `id`/`htmlFor` values, never as CSS selectors — safe.
- Runtime verification is manual (no headless browser in this environment): theme toggle, login/signup/support forms, modal, carousel, tier drag-and-drop, watchlist.
- Vulnerabilities: unchanged at 3 (2 moderate, 1 high).

Status: complete.

---

## Stage 4 — react-router 8.5.3 (2026-12-05)

Commands:

```
npm.cmd i react-router@^8.5.3
npm.cmd rm react-router-dom
```

Import migration (19 files):
- `src/app/App.jsx` → `import { RouterProvider } from 'react-router/dom';`
- 18 other files → `from 'react-router'` (mechanical replace).
- `react-router-dom` removed from `package.json` and the lockfile.

Files touched:
```
src/app/App.jsx
src/app/router.jsx
src/components/layout/{AppFooter,AppHeader,AuthLayout,Layout,MobileNavigation}.jsx
src/components/movie/{CollectionCard,MovieCard,MovieDetailsView}.jsx
src/features/NotFoundPage.jsx
src/features/auth/{LoginPage,SignupPage}.jsx
src/features/discover/DiscoverPage.jsx
src/features/home/HeroBanner.jsx
src/features/movie-details/MovieDetailsPage.jsx
src/features/support/SupportForm.jsx
src/features/tier-list/CandidatePanel.jsx
src/features/watchlist/WatchlistPage.jsx
```

Build (pass):

```
vite v8.4.1 building client environment for production...
✓ 235 modules transformed.
dist/assets/index-DaQ2hZHK.css 30.25 kB │ gzip:   6.59 kB
dist/assets/index-BcHDraIP.js 471.59 kB │ gzip: 149.56 kB
✓ built in 1.24s
```

Preview smoke test (pass):

```
/masreflix/           → 200 (958 bytes)
/masreflix/discover   → 200 (958 bytes)
/masreflix/movie/123  → 200 (958 bytes)
```

Notes:
- `react-router-dom@7.18.7` is literally `export { RouterProvider } from 'react-router/dom'; export * from 'react-router';` — hence the split import above. Using `react-router` for `RouterProvider` would drop the DOM-specific provider.
- Verified APIs present in v8: `createBrowserRouter` + `basename`, `RouterProvider`, `Link`, `NavLink`, `Outlet`, `ScrollRestoration` (`getKey`), `useLocation`, `useNavigate`, `useParams`, `useSearchParams`.
- Peers satisfied: Node 24.19.0 ≥ 22.22.0; React 19.3.1 ≥ 19.2.7.
- Vulnerabilities: 3 → 1 moderate after removing the v6 router chain.
- Manual verification: nav links, NavLink active state, 404 route, scroll restoration, discover query-string filters.

Status: complete.

---

## Stage 5 — Tailwind CSS 4.3.5, full CSS-native migration (2026-12-05)

Commands:

```
npm.cmd i -D tailwindcss@^4.3.5 @tailwindcss/vite@^4.3.5
npm.cmd rm autoprefixer postcss
Remove-Item tailwind.config.js, postcss.config.js
```

Result: `0 vulnerabilities` in the final tree.

### Config changes

`vite.config.js` — added the v4 Vite plugin:

```js
import tailwindcss from '@tailwindcss/vite';
plugins: [react(), tailwindcss()],
```

`src/styles/index.css`:
- `@tailwind base/components/utilities` → `@import 'tailwindcss' source(none);`
- Added explicit sources matching the old content globs:
  ```css
  @source '../../index.html';
  @source '../';
  ```
- Added `@theme inline` with all 17 color tokens (`rgb(var(--c-*))`), both font stacks, `--tracking-display`, `--container-page: 1440px`, `--shadow-lift`, `--shadow-glow`.
- `:focus-visible` rule: `outline-none` → `outline-hidden`.
- Added v4 preflight compatibility rule:
  ```css
  button:not(:disabled),
  [role="button"]:not(:disabled) { cursor: pointer; }
  ```
- Kept `:root` / `.dark` RGB-triplet tokens and `.no-scrollbar` untouched.

### Utility renames

| File | Before | After |
|---|---|---|
| `src/features/home/HeroBanner.jsx` (2) | `bg-gradient-to-r`, `bg-gradient-to-t` | `bg-linear-to-r`, `bg-linear-to-t` |
| `src/components/movie/MovieDetailsView.jsx` | `bg-gradient-to-t` | `bg-linear-to-t` |
| `src/components/ui/Modal.jsx` | `backdrop-blur-sm` | `backdrop-blur-xs` |
| `src/features/discover/DiscoverPage.jsx` | `rounded-sm` | `rounded-xs` |

Kept as-is (verified valid in v4): `ring-inset`, `ring-offset-2 ring-offset-bg`, `shadow-2xl`, bare `backdrop-blur`, `ring-1`/`ring-2`.

### Build (pass)

```
vite v8.4.1 building client environment for production...
✓ 235 modules transformed.
dist/index.html                 0.95 kB │ gzip:   0.53 kB
dist/assets/index-CldQ3gRD.css 44.06 kB │ gzip:   8.28 kB
dist/assets/index-Di-B8H76.js 471.59 kB │ gzip: 149.56 kB
✓ built in 418ms
```

### Compiled-output verification (pass)

Checked directly in `dist/assets/index-*.css`:

- `.max-w-page` → `max-width: 1440px`
- `.font-display` → `Bebas Neue, Oswald, Impact, ...`
- `.tracking-display` → `letter-spacing: .015em`
- `.shadow-lift` → `0 18px 40px -18px #000000a6`
- `.bg-tier-s/a/b/c/d` → `rgb(var(--c-tier-*))`
- `.ring-inset` → `--tw-ring-inset: inset`
- `.bg-linear-to-t`, `.backdrop-blur-xs`, `.rounded-xs` present
- Alpha modifiers compile via `color-mix`: `.bg-bg/85`, `.border-primary/20`, `.text-ink/85`, `::selection` (`bg-primary/30`) — 60 `color-mix` occurrences
- `:focus-visible` → `--tw-ring-color: rgb(var(--c-primary))`, `--tw-ring-offset-width: 2px`, `--tw-ring-offset-color: rgb(var(--c-bg))`, `outline-style: none` + forced-colors fallback
- `button:not(:disabled), [role="button"]:not(:disabled) { cursor: pointer }`
- `space-y-4` uses `:where(... > :not(:last-child))` (v4 selector)
- All 39 bare `border` usages in JSX are paired with an explicit color class — no reliance on the old default border color

Preview smoke test (pass): `/masreflix/`, `/masreflix/discover`, `/masreflix/tier-list` → 200; CSS asset → 200 (44,062 bytes).

### Notes

- With `@theme inline`, `--color-*` variables are not emitted; utilities carry `rgb(var(--c-*))` directly. No hand-written CSS references `var(--color-*)`, so this is safe and keeps theme switching working (`.dark` on `<html>`).
- `--shadow-glow` is defined but not emitted because it is unused in the source; it will generate if used later.
- CSS raw size grew 30.25 → 44.06 kB (v4 theme/`@property`/preflight), gzip only 6.59 → 8.28 kB.
- `source(none)` + explicit `@source` keeps scanning identical to the old `content` globs and avoids pulling classes from the markdown docs at the repo root.
- Browser floor: Safari 16.4+, Chrome 111+, Firefox 128+ (Tailwind v4.0 requirement).
- Remaining manual check: both themes, hover/focus, gradients, modal, tier drag-over ring, touch-device hover behavior.

Status: complete.

---

## Final verification (2026-12-05)

Dev server:

```
GET http://localhost:5173/masreflix/ → 200 (1141 bytes)
```

Final installed tree:

```
@tailwindcss/vite@4.3.5
@vitejs/plugin-react@6.3.1
axios@1.22.0
react@19.3.1
react-dom@19.3.1
react-router@8.5.3
tailwindcss@4.3.5
vite@8.4.1
```

`npm audit`: `found 0 vulnerabilities`.

CI note: `.github/workflows/deploy.yml` uses `node-version: 22`, which resolves to the latest 22.x (>= 22.22.0) and satisfies react-router 8's `engines.node >= 22.22.0`. No workflow change required.

Commit history:

```
24d976a chore: migrate to tailwind css v4 (css-native)
5a400e4 chore: migrate to react-router v8
14c3d3c chore: bump react and react-dom to 19.3.1
1b6d61c chore: bump vite to 8 and plugin-react to 6
5970e1b chore: bump axios to 1.22.0
2a9ece4 docs: record upgrade baseline (stage 0)
c67a372 wip: pre-upgrade working tree (user edits)
```

Open item: manual visual pass in a browser (both themes). `.vscode/` remains untracked and untouched.



