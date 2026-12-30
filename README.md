# LinkTree Clone

**English** | [اردو](README.ur.md) | [हिन्दी](README.hi.md) | [العربية](README.ar.md) | [Español](README.es.md)

Claim a handle, add your links and get one public page to share.

**Live demo:** https://linkedtreee.netlify.app/

## Features

- Claim your own handle, for example `/yourname`
- Add up to 50 links (web, email or phone), each with its own label and an icon for known platforms
- Upload a profile photo and drag and zoom to choose the crop
- Add a short bio
- Copy the address of your page with one click

## Built with

Next.js 16, Prisma, PostgreSQL on Supabase and Tailwind CSS 3, hosted on Netlify.

## Run it locally

```bash
npm install
cp .env.example .env    # set DATABASE_URL and DIRECT_URL
npx prisma db push      # creates the tables
npm run dev
```

## Environment variables

Both connection strings are in the Supabase dashboard under **Connect**.

```env
# Transaction pooler (port 6543), used by the running app
DATABASE_URL="postgresql://postgres.<ref>:<password>@aws-1-<region>.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"

# Session pooler (port 5432), used by prisma db push and migrate
DIRECT_URL="postgresql://postgres.<ref>:<password>@aws-1-<region>.pooler.supabase.com:5432/postgres"
```

## Deploying to Netlify

1. Connect the repository. Every push to `main` deploys.
2. Add the two variables under Site configuration, Environment variables.
3. Run `npx prisma db push` once from your machine to create the tables.

## Keeping the free database awake

Supabase pauses a free project after 7 days without activity. The [Keep Supabase Alive](.github/workflows/keep-alive.yml) workflow queries it every day. Add a repository secret called `DATABASE_URL` for it. A paused project cannot be woken by a ping: restore it from the Supabase dashboard and update the connection string if it changed.

## Contributing and security

Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [code of conduct](CODE_OF_CONDUCT.md) before opening a pull request. Report security problems privately, as described in [SECURITY.md](SECURITY.md).

## License

All rights reserved. The code is public so you can read it, but you may not copy, change, redistribute or sell it without written permission. See [LICENSE](LICENSE).
