# JobReadyU

Interactive, lecture-wise tech notes + career roadmaps (Full Stack, AI Full Stack, Software Developer, Software Engineer).

**Stack:** React (Vite) · Node/Express · PostgreSQL (Neon) · Gmail or Resend (email OTP)

## Run
```bash
npm run install:all
cp .env.example .env     # fill DATABASE_URL (Neon) + RESEND_API_KEY
npm run dev              # web: http://localhost:5173  api: :4000
```
- Empty `DATABASE_URL` uses embedded PGlite (local development only). With a Neon URL, tables are created automatically.
- Set `GMAIL_USER` and `GMAIL_APP_PASSWORD` to send codes through Gmail to any address.
- Without those, an empty `RESEND_API_KEY` prints the login code in the server terminal (development).
- `onboarding@resend.dev` only delivers to your own Resend account email. Verify a domain and set `MAIL_FROM` to email everyone.
- Production: `npm start` builds the client and serves it from Express. Set `NODE_ENV=production` and a strong `JWT_SECRET`.

## Adding notes
One file per topic in `server/content/topics/<id>.js`. Format: `server/content/FORMAT.md`. Validate: `node server/content/validate.js <id>`.
Topics/fields/roadmap order: `server/content/catalog.js`.

## Deployment

Hosted on Vercel. Every push to `main` deploys to production automatically.
