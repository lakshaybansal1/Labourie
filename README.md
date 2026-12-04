# Labourie

Labourie is a two-sided marketplace for local jobs. Hirers post jobs and manage
applications and bookings. Workers can register, create profiles, browse jobs,
and apply for work.

## Local development

1. Install dependencies with `npm ci`.
2. Set `DATABASE_URL` and `DIRECT_URL` to a development PostgreSQL database.
3. Set `NEXTAUTH_URL` to `http://localhost:3000` and set a unique
   `NEXTAUTH_SECRET`. See `.env.example` for the variable names.
4. Run `npx prisma migrate deploy` to apply the checked-in migrations.
5. Run `npm run dev`.

## Netlify production

Create a Netlify Database for this project. Netlify provides the runtime
connection as `NETLIFY_DB_URL` and automatically applies the SQL files under
`netlify/database/migrations`. Keep those files in sync with the Prisma
migrations when adding a schema change.

Set `NEXTAUTH_URL` to `https://labourieinusa.netlify.app` and set a
production-only `NEXTAUTH_SECRET` directly in Netlify before deploying. Verify
account creation, job posting, applications, and bookings after deployment.

Public job listings show city and state. The booking page provides the job
address to the participants.

Online payments are unavailable. A complete integration needs a booking-bound
checkout, verified payment events, and separate test-mode verification.
