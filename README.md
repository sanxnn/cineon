# Cineon

Modern movie and TV discovery platform. Built with Next.js, TypeScript, Tailwind CSS, and Prisma.

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Database:** Prisma 6 + SQLite (PostgreSQL-ready)
- **Data source:** TMDB API
- **Icons:** Lucide React

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment

Copy `.env.example` to `.env` and fill in your TMDB API key:

```bash
cp .env.example .env
```

Get a free key at <https://www.themoviedb.org/settings/api>.

```env
TMDB_API_KEY=your_key_here
DATABASE_URL="file:./dev.db"
```

### 3. Initialize the database

```bash
npm run db:generate
npm run db:push
```

### 4. Start the dev server

```bash
npm run dev
```

Visit <http://localhost:3000>.

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Run production build |
| `npm run lint` | ESLint |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:migrate` | Create/apply migration |
| `npm run db:push` | Push schema to DB without migration |
| `npm run db:studio` | Open Prisma Studio |

## Project structure

```
src/
  app/            # Next.js App Router
    page.tsx      # Homepage
    layout.tsx    # Root layout
    globals.css   # Design tokens & base styles
  components/
    ui/           # Shared UI components
  lib/
    prisma.ts     # Prisma client singleton
    tmdb.ts       # TMDB API abstraction
    env.ts        # Server-only env access
  types/
    tmdb.ts       # TMDB response types
prisma/
  schema.prisma   # Database schema
  migrations/     # SQL migrations
```

## Architecture notes

- **TMDB is the source of truth for metadata.** The local database only stores
  user-owned data: accounts, favorites, watchlist, watch history. TMDB IDs
  are referenced; full metadata is fetched on demand.
- **Server Components by default.** Only the navigation header is a Client
  Component (it uses `usePathname`).
- **TMDB responses are cached** for one hour via Next.js fetch revalidation.
- **Secret isolation:** `env.ts` is server-only and throws on client import.
  All TMDB calls route through `lib/tmdb.ts` so the API key is never exposed.

## Production migration to PostgreSQL

1. Edit `prisma/schema.prisma` and set `provider = "postgresql"`.
2. Update `DATABASE_URL` in `.env`.
3. Run `npm run db:migrate` to create the first Postgres migration.
