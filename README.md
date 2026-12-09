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

## Study streak and reminders
- A *study day* is any day (in the learner's own time zone) with a finished lecture, quiz or project step. Every Monday to Sunday week has one Rest day pass that covers a single missed day. Logic and tests: `server/streak.js`, `server/test/`.
- Reminder emails (`server/reminders.js`, templates in `server/mailTemplate.js`): one evening email at most per day, only to people who have not studied yet; a weekly recap on Sundays; gentle comeback emails after 2, 4, 7 and 14 quiet days, then silence. Every email has an unsubscribe link and `List-Unsubscribe` headers.
- A Vercel cron (`vercel.json`) calls `/api/cron/reminders` daily at 13:30 UTC (7:00 pm IST). It only emails people whose own clock says 5 to 10 pm, so on the free once-a-day cron this reaches India. An hourly cron (Vercel Pro) reaches every time zone with no code change.
- Set `CRON_SECRET` (and `APP_URL`) in the Vercel environment. Locally: `GET /api/cron/reminders?dry=1&force=1` lists who would get what, without sending.
- Preview every email as HTML: `node server/scripts/preview-emails.js out-folder`. Run the tests with `npm test`.

## Deployment

Hosted on Vercel. Every push to `main` deploys to production automatically.

## Company interview questions

Questions live in `server/content/interview/questions/*.js` (format in `server/content/interview/FORMAT.md`), grouped by company tier (Big Tech, top product, service, startup). Each has a 30-second answer, deep answer blocks (diagrams, code), follow-ups and tags for company, topic, lecture, level and round. They are compiled from commonly reported interview patterns, not verified leaks.

Check content after editing: `node server/content/interview/validate.js` (or pass file names). `npm test` also loads every file.

## Certificates

Finishing every lecture of a role's required topics unlocks a certificate (`server/certificate.js`). The server checks completion, the learner types their name, and the certificate gets a public code (`JRU-XXXXXXXXXX`). The shared link `/c/<code>` serves social preview tags and opens `/verify/<code>`, which anyone can use to verify it. The artwork is `client/src/lib/certificate.js` (one SVG, also used for the PNG download); the preview card image is `client/public/og-certificate.png`.

## HR round and referral guide

Chapters and copy-ready message templates live in `server/content/hr/parts/*.js` (format in `server/content/hr/FORMAT.md`, check with `node server/content/hr/validate.js`). The HR questions are the `behavioural` topic of the company interview bank, grouped into themes by `server/content/hr/themes.js`. Marking a chapter read counts as a study day.
