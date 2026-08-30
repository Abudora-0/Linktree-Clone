# LinkTree Clone

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma)](https://www.prisma.io/)
[![Supabase](https://img.shields.io/badge/Database-Supabase%20Postgres-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Live Demo](https://img.shields.io/badge/demo-online-brightgreen)](https://linkedtreee.netlify.app/)

**Live Demo:** https://linkedtreee.netlify.app/

A full-stack Linktree clone where users can create a personalized page with a custom handle and share all their links in one place.

`nextjs` `react` `prisma` `postgresql` `supabase` `tailwindcss` `link-in-bio` `linktree-clone`

---

## About

LinkTree Clone lets anyone create a public profile page at a unique URL (e.g. `/yourhandle`) and add as many links as they want. Built with Next.js and Prisma, it uses a PostgreSQL database to persist profiles and links. The UI is clean and minimal, focused on the core Linktree experience.

---

## Features

- **Custom handle** — claim a unique URL for your profile
- **Add multiple links** — store any number of links with labels
- **Profile picture with crop tool** — upload a photo and drag/zoom to pick exactly which part is used, just like Instagram or Twitter
- **Bio** — personalize your page with a short description
- **Public profile page** — shareable link that anyone can visit
- **Persistent storage** — all data saved to PostgreSQL via Prisma

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Full-stack React framework |
| Prisma | ORM for database access |
| PostgreSQL (Supabase) | Cloud database |
| Tailwind CSS | Styling |

---

## Getting Started

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Fill in DATABASE_URL, DIRECT_URL, NEXT_PUBLIC_HOST (see below)

# Generate the Prisma client and push the schema
npx prisma generate
npx prisma db push

# Start development server
npm run dev
```

---

## Environment Variables

Copy `.env.example` to `.env` and fill in the values. Grab the two connection
strings from the Supabase dashboard → **Connect**.

```env
# Transaction pooler (port 6543) — used by the app at runtime. Suited to
# serverless (Netlify Functions). The pgbouncer/connection_limit params are
# required for Prisma to work through the pooler.
DATABASE_URL="postgresql://postgres.<ref>:<pw>@aws-1-<region>.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"

# Session pooler (port 5432) — used only by `prisma migrate` / `prisma db push`.
DIRECT_URL="postgresql://postgres.<ref>:<pw>@aws-1-<region>.pooler.supabase.com:5432/postgres"

# Public base URL of the app, with trailing slash.
NEXT_PUBLIC_HOST="http://localhost:3000/"
```

`schema.prisma` reads `DATABASE_URL` for queries and `DIRECT_URL` for
migrations, so both must be set.

---

## Deployment (Netlify)

1. Connect the repo to Netlify — pushes to `main` auto-deploy.
2. Set the environment variables above in **Site configuration → Environment
   variables** (mark `DATABASE_URL` and `DIRECT_URL` as *secret*, same value in
   all deploy contexts). Set `NEXT_PUBLIC_HOST` to the live site URL.
3. Run migrations against the database once from your machine:
   `npx prisma db push` (or `npx prisma migrate deploy`).

### Keeping the free Supabase project alive

Supabase pauses free-tier projects after 7 days of inactivity. The
[`Keep Supabase Alive`](.github/workflows/keep-alive.yml) GitHub Action pings
the database daily to prevent this.

- Add a repo secret `DATABASE_URL` (Settings → Secrets and variables → Actions)
  with a working pooler connection string.
- The workflow re-enables its own schedule so GitHub won't disable it after
  60 days of repo inactivity.
- If the project *does* get paused, a ping can't wake it — restore it from the
  Supabase dashboard, then update the connection string wherever it's used
  (local `.env`, Netlify vars, the GitHub secret) since the host/password may
  have changed.

---

## License

Distributed under the [MIT License](LICENSE).
