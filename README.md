# LinkTree Clone

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma)](https://www.prisma.io/)
[![Supabase](https://img.shields.io/badge/Database-Supabase%20Postgres-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Live Demo](https://img.shields.io/badge/demo-online-brightgreen)](https://glistening-tarsier-b0cc69.netlify.app)

**Live Demo:** https://glistening-tarsier-b0cc69.netlify.app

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
# Add your DATABASE_URL

# Push schema to database
npx prisma migrate dev

# Start development server
npm run dev
```

---

## Environment Variables

```env
DATABASE_URL=your_postgresql_connection_string
NEXT_PUBLIC_HOST=http://localhost:3000/
```

---

## License

Distributed under the [MIT License](LICENSE).
