# Portfolio (React + Node)

A single-page portfolio with a contact form. Emails are sent to the site owner and a copy is sent to the user.

## Structure

- `client/` — React (Vite)
- `server/` — Express API + Brevo email API

## Getting started

### 1. Backend (email)

```bash
cd server
copy .env.example .env
```

Fill in `.env` with `BREVO_API_KEY`, `OWNER_EMAIL`, and `MAIL_FROM` (verified sender in Brevo).

```bash
npm run dev
```

Server: http://localhost:3001

### 2. Frontend

In a second terminal:

```bash
cd client
npm run dev
```

Site: http://localhost:5173

## Contact form

Fields: name, phone, email, comment.

- `POST /api/contact` — validation, email to owner, copy to user
- Success and error states are shown in the UI

## AI assistant

Floating **AI** button — answers questions about skills, experience, and hiring (for recruiters).

1. Get an API key: https://platform.openai.com/api-keys
2. Add to `server/.env`:

```
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o-mini
```

3. Restart the server. Check: `GET http://localhost:3001/api/health` → `{ "ok": true, "ai": true }`

Endpoint: `POST /api/chat` with `{ "message": "...", "lang": "en"|"ru", "history": [] }`

## Content

Edit `client/src/i18n/translations.js` and `client/src/data/shared.js`.

## Production (Vercel + Render)

| Service | URL |
|---------|-----|
| Frontend | Vercel (`client/` as root directory) |
| Backend | https://my-portfolio-fn83.onrender.com |

### Vercel — Environment Variables

```
VITE_API_URL=https://my-portfolio-fn83.onrender.com
```

Redeploy after adding/changing (Vite bakes env at build time).

### Render — Environment Variables

**Important:** Render free tier blocks SMTP ports (`587`/`465`). Use the Brevo HTTPS API:

```
BREVO_API_KEY=xkeysib-...
OWNER_EMAIL=you@example.com
MAIL_FROM=verified-sender@example.com
SITE_NAME=My Portfolio
CLIENT_ORIGIN2=https://your-app.vercel.app
CLIENT_ORIGIN_PATTERNS=^https://my-portfolio.*\.vercel\.app$
```

Do not set `PORT`. Redeploy after changing env vars.

`CLIENT_ORIGIN_PATTERNS` allows all Vercel preview URLs without updating after each deploy.

## Build

```bash
cd client && npm run build
```

For local production testing, deploy `client/dist` and the API server.
