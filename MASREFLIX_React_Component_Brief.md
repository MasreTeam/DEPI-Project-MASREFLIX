# MASREFLIX --- React Component Implementation Brief

## 1. Project overview

MASREFLIX is a student-built movie discovery and watchlist interface.
This document translates the inspected Figma **Home** design into
practical guidance for implementing the React components.

-   **Design file:** [MASREFLIX in
    Figma](https://www.figma.com/design/nulNDjdo9vvB3WVMRU1icp/MASREFLIX--Copy-?node-id=0-1&t=dXkU0Dt4lNFxIxmA-1)
-   **Inspected frame:** `Home` --- node `113:120`
-   **Frame size:** 1920 × 3593 px
-   **Suggested stack:** React, TypeScript, Vite, Tailwind CSS, React
    Router
-   **Important:** The Figma frame is a desktop design reference, not a
    responsive implementation. Rebuild it with responsive layouts rather
    than copying its fixed pixel positions.

This is an implementation guide, not generated React code. The goal is
to help the team build and understand the components themselves.

------------------------------------------------------------------------

## 2. Home page structure

The inspected Home frame contains four major sections:

  Section                     Figma node   Approximate position and size
  ------------------------- ------------ -------------------------------
  Header / hero                 `310:98`               y: 0, 1920 × 1080
  Movie discovery content      `310:100`            y: 1080, 1920 × 1080
  Support section              `348:766`             y: 2160, 1920 × 928
  Footer                       `348:815`             y: 3088, 1920 × 505

### Header and hero

-   Navigation links: Home, Discover, Game, TierList, WatchList,
    Support.
-   Featured movie: **Spider-Man: No Way Home**.
-   Visible metadata: rating 8.2, year 2021, duration 1 hour 55 minutes,
    genre Sci-fi.
-   Actions: **Watch trailer** and **Watch now**.
-   A horizontal movie-poster carousel appears near the bottom of the
    hero.

### Movie discovery content

-   Sections include **Trending Movies** and **All Time Favorites**.
-   Each section displays a horizontal row of movie posters.
-   Poster cards are approximately 267 × 355 px in the desktop
    reference. Treat this as a visual reference, not a fixed size for
    every viewport.

### Support section

-   Two-column layout.
-   Left side: heading, explanatory text, FAQ accordion, and poster
    imagery.
-   FAQ categories shown:
    -   Account and login
    -   Playback problems
    -   Games and tier lists
-   Right side: contact form with a two-column field arrangement,
    phone/country-code style input, message area, checkbox, and submit
    action.

### Footer

-   Multiple groups of navigation or informational links.
-   Social media buttons.
-   Recreate the grouping and hierarchy; make the columns collapse
    cleanly on smaller screens.

------------------------------------------------------------------------

## 3. Recommended component structure

A practical structure for a beginner team:

``` text
src/
├── assets/
│   ├── images/
│   │   ├── movies/
│   │   └── backgrounds/
│   └── icons/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── movie/
│   │   ├── FeaturedMovie.tsx
│   │   ├── MovieCard.tsx
│   │   ├── MovieCarousel.tsx
│   │   └── MovieMetadata.tsx
│   ├── support/
│   │   ├── FAQAccordion.tsx
│   │   ├── FAQItem.tsx
│   │   └── ContactForm.tsx
│   └── common/
│       ├── Button.tsx
│       └── SectionHeading.tsx
├── pages/
│   ├── Home.tsx
│   ├── Discover.tsx
│   ├── Support.tsx
│   ├── Login.tsx
│   └── Signup.tsx
├── data/
│   └── movies.ts
├── types/
│   └── movie.ts
├── App.tsx
└── main.tsx
```

Do not create every folder immediately if the team is not using it yet.
Add structure as the application grows.

------------------------------------------------------------------------

## 4. Component responsibilities

  -----------------------------------------------------------------------
  Component               Responsibility          Useful props / data
  ----------------------- ----------------------- -----------------------
  `Navbar`                Brand, navigation       `links`, `activePath`
                          links, account actions, 
                          mobile navigation       

  `FeaturedMovie`         Hero background,        `movie`,
                          featured title,         `onWatchTrailer`,
                          summary, metadata, CTA  `onWatchNow`
                          buttons                 

  `MovieMetadata`         Consistent display of   `rating`, `year`,
                          rating, year, duration, `duration`, `genre`
                          and genre               

  `MovieCarousel`         Displays a horizontal   `title`, `movies`
                          list of movies and      
                          carousel controls       

  `MovieCard`             Displays a poster and   `movie`, `onSelect`
                          movie information;      
                          supports                
                          selection/hover         

  `SectionHeading`        Reusable section title  `title`, `actionLabel`
                          and optional supporting 
                          action                  

  `FAQAccordion`          Holds and displays FAQ  `items`
                          items                   

  `FAQItem`               Displays one question   `question`, `answer`,
                          and its expandable      `isOpen`, `onToggle`
                          answer                  

  `ContactForm`           Collects, validates,    `onSubmit`
                          and submits support     
                          requests                

  `Footer`                Displays footer link    `linkGroups`,
                          groups and social links `socialLinks`

  `Button`                Reusable button styling `variant`, `type`,
                          and variants            `disabled`, `onClick`
  -----------------------------------------------------------------------

### Suggested component relationships

``` text
Home
├── Navbar
├── FeaturedMovie
│   └── MovieMetadata
├── MovieSection
│   ├── SectionHeading
│   └── MovieCarousel
│       └── MovieCard
├── SupportSection
│   ├── FAQAccordion
│   │   └── FAQItem
│   └── ContactForm
└── Footer
```

`MovieSection` and `SupportSection` can be small page-level components.
They do not need to become reusable components unless that becomes
useful.

------------------------------------------------------------------------

## 5. Suggested movie data model

Keep movie information separate from the visual components. For example:

``` ts
export type Movie = {
  id: number;
  title: string;
  posterUrl: string;
  backdropUrl?: string;
  overview?: string;
  rating?: number;
  year?: number;
  duration?: string;
  genre?: string;
};
```

A movie card should receive a `movie` object through props rather than
containing hard-coded movie information internally.

This makes it easier to replace sample data with API data later.

------------------------------------------------------------------------

## 6. Expected interactions

  -----------------------------------------------------------------------
  Element                             Expected behavior
  ----------------------------------- -----------------------------------
  Navbar links                        Navigate to the relevant route
                                      using React Router

  Mobile menu                         Open and close navigation on
                                      smaller screens

  Movie card                          Open the movie details page or
                                      selected movie view

  Carousel arrows                     Scroll the poster row horizontally

  Watch trailer                       Open a trailer modal or trailer
                                      page

  Watch now                           Navigate to the viewing/watch page
                                      or a clearly labelled placeholder

  Watchlist action                    Add or remove the movie from the
                                      user's watchlist

  FAQ item                            Expand or collapse its answer

  Contact form                        Validate fields and show
                                      success/error feedback

  Footer links                        Navigate to the correct page or
                                      external destination
  -----------------------------------------------------------------------

For a frontend-only student project, do not pretend that authentication,
persistent user accounts, or real video streaming work if there is no
backend or playback integration. Use clear demo behavior where
necessary.

------------------------------------------------------------------------

## 7. Responsive implementation guidance

The Figma reference is 1920 px wide. Do not position every element with
absolute coordinates copied from the design.

Recommended approach:

-   Use a centered container with a sensible maximum width.
-   Use Flexbox for navigation and horizontal alignment.
-   Use CSS Grid for the support section and contact form.
-   Let movie carousels scroll horizontally on smaller screens.
-   Reduce poster widths at smaller breakpoints.
-   Stack the support columns vertically on mobile.
-   Make the footer link groups wrap or stack.
-   Check for horizontal overflow at phone, tablet, laptop, and desktop
    widths.
-   Use consistent spacing and typography tokens rather than unrelated
    one-off values.

------------------------------------------------------------------------

## 8. Visual assets and design tokens

Use the actual assets from the Figma file where possible:

-   Movie posters
-   Hero/background artwork
-   Logo
-   Icons and social media marks

Export assets from Figma and store them in the project's `src/assets`
directory. Avoid relying on temporary Figma export URLs in the finished
application.

**Design-token caution:** The exact color and font tokens have not yet
been verified from the Figma variables. Do not treat previously
suggested colors or fonts as confirmed specifications. Inspect the
actual Figma styles/variables before finalizing the Tailwind theme.

------------------------------------------------------------------------

## 9. Suggested implementation order

Build in small pieces and integrate frequently:

1.  **Project foundation:** Vite, React, TypeScript, Tailwind, and React
    Router.
2.  **Shared layout:** Navbar and Footer.
3.  **Movie primitives:** MovieCard and MovieMetadata.
4.  **Movie sections:** MovieCarousel and SectionHeading.
5.  **Hero:** FeaturedMovie.
6.  **Support UI:** FAQAccordion and ContactForm.
7.  **Page integration:** Assemble the components in Home.
8.  **Responsive pass:** Test and refine all major screen sizes.
9.  **Interactions:** Connect routes, carousel controls, FAQ state, and
    form validation.
10. **API integration:** Replace mock movie data only after the UI works
    with local data.

Build and test one component at a time. Do not wait until every
component is complete before integrating with the main page.

------------------------------------------------------------------------

## 10. Team implementation advice

-   Agree on component names, prop shapes, and file locations before
    splitting tasks.
-   Keep shared components focused; avoid making one giant component for
    the entire page.
-   Keep data separate from presentation.
-   Use Git branches and pull requests so work can be reviewed before
    merging.
-   Integrate early to catch styling and prop mismatches.
-   Assign one person responsibility for checking integration and
    consistency, not for rewriting everyone's work.
-   Prefer a working, responsive version of the core Home page over many
    unfinished features.

### First milestone

The first useful milestone is a responsive Home page with:

-   Navbar
-   Featured movie hero
-   One working movie carousel using local sample data
-   Footer

Then add the second movie section, Support section, and interactions.

------------------------------------------------------------------------

## 11. Scope and limitations of this brief

This brief is based on the inspected **Home** frame and its visible
section structure. It is not a complete specification of every screen in
the Figma file. Exact measurements, colors, typography, hover states,
mobile layouts, and all other page designs should be checked directly in
Figma before implementation.
