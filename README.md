# 🎬 MASREFLIX

📎 **Project Name:** **MASREFLIX**

<div align="center">

**A modern, responsive web-based movie discovery platform.**

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Tailwind%20CSS](https://img.shields.io/badge/Tailwind_CSS-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://www.ecma-international.org/)

</div>

---

## 📌 Project Overview

**MASREFLIX** is a web-based movie discovery platform designed to help users easily explore, search, and discover movies based on their interests.

The platform allows users to browse movies, search for specific titles, explore movie details, discover movies by genre, and maintain a personal watchlist. It also ships real account creation and login, backed by a small Express + Prisma API with JWT sessions.

The project is developed as a collaborative team project, focusing on applying modern frontend development concepts, API integration, responsive UI design, and software engineering practices.

---

## 👥 Team Members

| Member | Role |
| :--- | :--- |
| **Mohamed Hatem Ragheb** | — |
| **Ahmed Hossam Said** | — |
| **Seifeldeen Mohamed Farouk** | — |
| **Eyad Hesham Hassan** | — |
| **Reham Mohamed Ibrahim** | — |
| **Rana Fathy Mahmoud** | — |

---

## 🎓 Instructor

> 🎓 **Hesham Mohamed**

---

## 🎯 Project Objectives

* Build a functional and responsive movie discovery platform.
* Develop a real-world React application using component-based architecture and reusable components.
* Integrate and consume an external movie API.
* Implement movie search, filtering, categorization, and detailed movie information.
* Implement a personal watchlist feature.
* Practice collaborative development using Git and GitHub.
* Deliver a complete and polished MVP within a **5-week development period**.

---

## 📦 Project Scope

### 🔹 Core Features

* **🏠 Home Page**
  * Featured movie
  * Trending movies
  * Popular movies
  * Movie categories

* **🔎 Movie Search**
  * Search movies by title
  * Display search results
  * Handle empty/no-result searches

* **🎭 Movie Categories**
  * Browse movies by genre
  * Filter movies based on selected categories

* **🎬 Movie Details**
  * Movie poster, title, description, and release date
  * Genre, rating, and cast information
  * Similar movies recommendation

* **❤️ Watchlist**
  * Add or remove movies from watchlist
  * View saved movies

* **📱 Responsive Design**
  * Optimized for Desktop, Tablet, and Mobile

---

### 🔹 Technical Scope

* **Frontend:** React, Vite, Tailwind CSS, React Router, JavaScript
* **Backend & Auth:** Node.js, Express, Prisma with SQLite, JWT + bcrypt
* **Movie Data:** TMDB API (live) ➡️ bundled demo dataset (fallback when no TMDB key is present)
* **Development Tools:** Git & GitHub, GitHub Pages, component-based architecture, REST API integration

---

### 🔹 Out of Scope for Initial Version
To keep the project achievable within five weeks, the following features are excluded from the MVP:
* Complex recommendation algorithms
* Social networking features
* Advanced user reviews & real-time messaging
* Advanced AI-based recommendations

---

## 📅 Project Plan (5 Weeks)

### 🗓️ Week 1 — Planning & Project Setup
* Finalize project requirements & define MVP features.
* Design application structure & UI wireframes.
* Create GitHub repository and initialize React project.
* Set up project folders, components, and mock movie data.
* **Deliverable:** Project structure + initial UI + mock data.

### 🗓️ Week 2 — Core UI Development
* Build Navbar, Footer, and Home page.
* Create reusable Movie Card component and movie sections.
* Build Discover page and implement responsive layouts.
* **Deliverable:** Functional frontend structure with major pages.

### 🗓️ Week 3 — Movie Functionality & API Integration
* Integrate the movie API.
* Implement movie search, genre filtering, and details page.
* Display dynamic movie information and handle loading/error states.
* **Deliverable:** Fully functional movie discovery and search experience.

### 🗓️ Week 4 — Watchlist & Integration
* Implement watchlist functionality.
* Connect remaining components and improve navigation/UX.
* Refactor reusable components and test major features.
* **Deliverable:** Complete MVP with all core features connected.

### 🗓️ Week 5 — Testing, Refinement & Presentation
* Perform functional testing, bug fixing, and performance optimization.
* Clean codebase and prepare project documentation.
* Prepare final presentation, demo, and deployment.
* **Deliverable:** Final polished project + documentation + presentation.

---

## 🚀 Final Deliverable

By the end of the five weeks, the team aims to deliver a responsive **Movie Discovery Platform** following the user flow:

```text
Home ➡️ Discover/Search ➡️ Movie Details ➡️ Watchlist
```

---

## 🔗 Project Link

* **Repository:** https://github.com/MasreTeam/DEPI-Project-MASREFLIX
* **Live demo:** https://masreteam.github.io/DEPI-Project-MASREFLIX/

---

# Development Documentation

## Stack

Movie discovery app: React + Vite + Tailwind + React Router + Axios on the frontend, with a small Express + Prisma + SQLite auth API in `server/`.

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

- `vite.config.js` sets `base: '/DEPI-Project-MASREFLIX/'` and `src/app/router.jsx` uses `import.meta.env.BASE_URL` as the router basename, so the app works under the project path.
- The workflow copies `dist/index.html` to `dist/404.html` so GitHub Pages serves the SPA shell for deep links.
- `VITE_TMDB_API_KEY` is stored as a repository secret and injected during `npm run build`. Because it is compiled into the public bundle, use a TMDB key dedicated to this project so it can be revoked independently.
- `VITE_API_BASE_URL` is a repository secret pointing at the deployed Express API; it is baked into the auth client at build time.
- Note: the API uses SQLite. Render's free filesystem is ephemeral, so a production deploy needs a persistent disk, a different host, or a Postgres switch.
- Pages must be enabled with the **GitHub Actions** source (Settings → Pages → Build and deployment).
