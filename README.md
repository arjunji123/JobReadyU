# JobReadyU

Interactive, lecture-wise tech notes + career roadmaps (Full Stack, AI Full Stack, Software Developer, Software Engineer).

**Stack:** React (Vite) · Node/Express · PostgreSQL (Neon) · Resend (email OTP)

## Run
```bash
npm run install:all
cp .env.example .env     # fill DATABASE_URL (Neon) + RESEND_API_KEY
npm run dev              # web: http://localhost:5173  api: :4000
```
- `DATABASE_URL` khali = embedded PGlite (local dev only). Neon URL daalte hi tables auto-create ho jaate hain.
- `RESEND_API_KEY` khali = OTP server terminal me print hota hai (dev).
- Resend ka `onboarding@resend.dev` sender sirf aapke Resend account ke email pe bhej sakta hai; sabko bhejne ke liye domain verify karke `MAIL_FROM` set karo.
- Production: `npm start` (client build karke Express se serve karta hai). Set `NODE_ENV=production`, strong `JWT_SECRET`.

## Adding notes
One file per topic in `server/content/topics/<id>.js`. Format: `server/content/FORMAT.md`. Validate: `node server/content/validate.js <id>`.
Topics/fields/roadmap order: `server/content/catalog.js`.
