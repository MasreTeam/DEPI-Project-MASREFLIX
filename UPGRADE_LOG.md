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
- Vulnerabilities: 5 → 3 (2 moderate, 1 high).

Status: complete.
