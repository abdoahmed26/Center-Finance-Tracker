# Center Finance Tracker

A responsive finance dashboard for tracking center income, expenses, and net cash flow. The app uses Next.js App Router, Prisma, PostgreSQL, custom email/password authentication, and basic PWA support.

## Features

- Custom login and register flow without NextAuth
- HTTP-only database-backed sessions
- Password hashing with Node crypto `scrypt`
- Per-user transactions stored in PostgreSQL
- Add, edit, delete, and filter transactions
- Responsive RTL dashboard UI
- Installable PWA manifest and service worker offline fallback

## Tech Stack 

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Prisma 7
- PostgreSQL

## Getting Started

Install dependencies:

```bash
npm install
```

Create your local environment file:

```bash
copy .env.example .env
```

Update `.env` with your PostgreSQL connection string:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/center_finance_tracker?schema=public"
AUTH_COOKIE_NAME="center_finance_session"
```

Generate Prisma Client and run migrations:

```bash
npm run db:generate
npm run db:migrate
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev          # Start Next.js development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:generate  # Generate Prisma Client
npm run db:migrate   # Run Prisma migrations
npm run db:studio    # Open Prisma Studio
```

## Database

The Prisma schema is in `prisma/schema.prisma`.

Main models:

- `User`: registered users
- `Session`: custom auth sessions
- `Transaction`: income and expense records

Transaction dates are stored as PostgreSQL `DATE` values to avoid timezone day-shift bugs.

## PWA

PWA files:

- `app/manifest.ts`
- `public/sw.js`
- `public/offline.html`
- `public/pwa-icon.svg`
- `app/_components/pwa-register.tsx`

Full PWA behavior requires HTTPS in production. `localhost` works for local testing.

## Project Structure

```text
app/
  _components/
    dashboard/
    pwa-register.tsx
  login/
  register/
  auth-actions.ts
  transaction-actions.ts
  manifest.ts
lib/
  generated/prisma/
  password.ts
  prisma.ts
  session.ts
prisma/
  migrations/
  schema.prisma
public/
  offline.html
  pwa-icon.svg
  sw.js
```

## Notes

- The app uses custom auth, so every server action that mutates data should verify the current user.
- Do not commit `.env`; it is ignored by Git.
- If `next build` needs to fetch Google fonts, make sure your environment has network access.
