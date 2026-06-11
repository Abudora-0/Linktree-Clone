# LinkTree Clone

**Live Demo:** https://glistening-tarsier-b0cc69.netlify.app

A full-stack Linktree clone where users can create a personalized page with a custom handle and share all their links in one place.

---

## About

LinkTree Clone lets anyone create a public profile page at a unique URL (e.g. `/yourhandle`) and add as many links as they want. Built with Next.js and Prisma, it uses a PostgreSQL database to persist profiles and links. The UI is clean and minimal, focused on the core Linktree experience.

---

## Features

- **Custom handle** — claim a unique URL for your profile
- **Add multiple links** — store any number of links with labels
- **Profile picture & bio** — personalize your page with an image and description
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
