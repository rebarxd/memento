# Memento

**Stories worth remembering.**

Memento is a personal media journal for collecting, organizing, and documenting stories worth remembering.

It is designed to bring anime, manga, manhwa, manhua, movies, and TV series into one personal library, with reviews and reflections attached to each entry.

## Overview

Memento is a personal media journal with a focus on:

- **Personal collection** — keep track of media you have watched or read.
- **Reviews** — write personal thoughts, reflections, and ratings.
- **Media discovery** — retrieve media information from external metadata providers.
- **Public library** — allow visitors to explore published entries and reviews.
- **Story suggestions** — let visitors suggest media to be added to the collection.

## Media Categories

| Category | Metadata Provider |
|---|---|
| Anime | AniList |
| Manga | AniList |
| Manhwa | AniList |
| Manhua | AniList |
| Movies | TMDB |
| TV Series | TMDB |

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 (App Router) | Full-stack web framework |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling |
| shadcn/ui | UI components |
| Radix UI | Accessible component primitives |
| Supabase | PostgreSQL database, authentication, and storage |
| AniList GraphQL API | Anime and manga metadata |
| TMDB API | Movie and TV series metadata |
| Vitest | Unit testing |
| Vercel | Deployment platform |
| GitHub | Version control |

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js 22
- npm
- Git

### 1. Clone the repository

```bash
git clone <repository-url>
cd memento
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key

TMDB_API_READ_ACCESS_TOKEN=your_tmdb_read_access_token
```

**Environment variables:**

- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: Supabase publishable key.
- `TMDB_API_READ_ACCESS_TOKEN`: TMDB API read access token.

AniList metadata integration uses its GraphQL API and does not currently require an API key.

Never commit `.env.local` or expose private API credentials.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Metadata Integration

Memento uses external providers to retrieve media information.

### AniList

Used for:

- Anime
- Manga
- Manhwa
- Manhua

Integration includes:

- GraphQL API client
- Search queries
- Response structure validation
- Metadata normalization
- Media classification
- Synopsis cleanup

### TMDB

Used for:

- Movies
- TV series

Integration includes:

- API client
- Search queries
- Response validation
- Metadata normalization
- Genre mapping
- Poster URL generation
- Release year extraction

### Unified Metadata Search

Both providers are integrated through a unified search function:

```ts
searchMediaMetadata(query, mediaType)
```

The function selects the appropriate provider, normalizes the results into a common metadata format, and filters invalid results.

<!-- ## Testing

Memento uses Vitest for unit testing.

Run all tests:

```bash
npm test
```

Run a specific test file:

```bash
npx vitest run src/lib/metadata/__tests__/search.test.ts
```

Run TypeScript type checking:

```bash
npx tsc --noEmit
```

### Current Test Coverage

The metadata integration currently has:

| Test Suite | Tests |
|---|---:|
| AniList API Client | 8 |
| AniList Queries | 4 |
| AniList Normalization | 8 |
| TMDB API Client | 9 |
| TMDB Queries | 5 |
| TMDB Normalization | 12 |
| Unified Search | 12 |
| Metadata Validation | 7 |
| Synopsis Cleanup | 9 |
| **Total** | **74** |

Latest verification:

- TypeScript: Passed
- Test files: 9 passed
- Unit tests: 74 passed -->

## Project Status

Memento is currently under active development.

Completed milestones include:

- Initial project setup and configuration.
- Supabase client integration and database foundations.
- Media data types, queries, and mutations.
- External metadata integration with AniList and TMDB.
- Metadata validation and normalization.
- Unified metadata search.
- Metadata integration unit testing and hardening.

The metadata integration hardening milestone (M6) is complete, with all 74 unit tests passing.

Further development will focus on reviewing the integration, cleaning up temporary development resources, and building the application experience.

## Design Direction

Memento follows a dark, editorial, and cinematic visual direction.

Design principles:

- Dark interface with warm beige accents.
- Clean typography and readable layouts.
- Personal and reflective atmosphere.
- Focus on media artwork and written reviews.

**Tagline:** Stories worth remembering.

## License

This project is currently developed as a personal project. Licensing details will be added when decided.