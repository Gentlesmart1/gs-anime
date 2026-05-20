# Anime Watching Platform Implementation Plan

Build a responsive, modern anime discovery and "watching" interface (client-side only). Users can browse anime, view details, and simulate a watching experience.

## Scope Summary
- **Anime Catalog**: A home page with categories (Trending, Popular, Genres).
- **Search**: Functional search bar to find anime.
- **Anime Details**: Dedicated page for descriptions, episode lists, and ratings.
- **Video Player Simulator**: A dedicated viewing page with a mockup player and episode selection.
- **Watchlist**: Client-side (localStorage) "My List" feature.
- **Responsive Design**: Mobile-first approach using Tailwind CSS.

## Non-Goals
- Real video streaming (will use placeholders/trailers if available from APIs).
- User accounts/authentication.
- Server-side database (persistence via `localStorage`).

## Assumptions & Open Questions
- We will use the [Jikan API](https://jikan.moe/) (Unofficial MyAnimeList API) for data fetching as it's free and requires no API key.
- "Watching" will be simulated with a trailer player or a static placeholder if no video is available.

## Affected Areas
- **Frontend**: All React components, routing, and state management.
- **Data Layer**: API fetch hooks and localStorage for the Watchlist.

## Phases

### Phase 1: Setup & Architecture
- Initialize React Router for navigation (`/`, `/search`, `/anime/:id`, `/watch/:id`, `/watchlist`).
- Set up a basic Layout component (Navbar, Footer).
- Create a shared API utility for Jikan API calls.
- **Owner**: `frontend_engineer`

### Phase 2: Home & Search Pages
- Implement the Hero section and horizontal scrolling carousels for anime categories.
- Build the Search results page with grid layout.
- Integrate search functionality into the Navbar.
- **Owner**: `frontend_engineer`

### Phase 3: Anime Details & Watchlist
- Create the Anime Detail page with metadata (score, synopsis, genres, etc.).
- Implement "Add to Watchlist" functionality using `localStorage`.
- Build the Watchlist page to display saved items.
- **Owner**: `frontend_engineer`

### Phase 4: Watch Experience
- Build the `/watch/:id` page.
- Embed a YouTube player (if trailer exists) or a custom placeholder video component.
- Add an episode selector sidebar/grid.
- **Owner**: `frontend_engineer`

### Phase 5: Polishing & UI/UX
- Add loading skeletons for better perceived performance.
- Final CSS/Tailwind tweaks for a dark-themed "Netflix-style" aesthetic.
- Ensure all mobile views are optimized.
- **Owner**: `quick_fix_engineer`

## Sequencing Constraints
- Phase 1 must be completed before any other phase to provide the routing and layout foundation.
- Phase 4 depends on Phase 3's data fetching patterns.
