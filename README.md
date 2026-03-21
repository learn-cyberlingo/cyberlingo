# Cyberlingo

Cyberlingo is a mobile-first web app to teach cybersecurity with Duolingo-style micro-learning journeys.

## Architecture

- `frontend/`: static JavaScript app, suitable for GitHub Pages hosting
- `backend/`: Cloudflare Worker REST API in JavaScript
- `backend/sql/`: Cloudflare D1 schema and seed scripts

## Topics (initial)

- Programming Languages: C, Python, Bash, JavaScript
- Operating Systems: GNU/Linux, Windows
- Network
- Databases
- Information Security

## Levels

1. Level 1 (Basic)
2. Level 2 (Basic)
3. Level 3 (Intermediate)
4. Level 4 (Intermediate)
5. Level 5 (Advanced)
6. Level 6 (Advanced)

Each topic now has exactly 3 lessons per level (18 lessons per topic).

## i18n

- Supported languages: English (`en`), Portuguese (`pt`), Spanish (`es`)
- User can select:
  - Display language
  - Learning languages (multi-select)
- API supports `?lang=en|pt|es` on all read endpoints

## Auth Session Model

- Backend-managed session cookie (`HttpOnly`)
- No frontend token storage for authentication
- Frontend requests use `credentials: include`

## Frontend (GitHub Pages)

1. Push this repository to GitHub.
2. Enable Pages for the repository and set source to root or `/frontend` depending on your preferred structure.
3. If serving from `/frontend`, publish that folder directly (recommended).
4. Update `API_BASE` in `frontend/app.js` with your Worker URL.

## Backend (Cloudflare Worker + D1)

### 1. Install dependencies

```bash
cd backend
npm install
```

### 2. Create D1 database

```bash
npx wrangler d1 create cyberlingo-db
```

Copy the generated `database_id` into `backend/wrangler.toml`.

### 2.1 Set APP origin for cookie sessions

Set `APP_ORIGIN` in `backend/wrangler.toml` to your frontend origin.
You can provide multiple origins separated by commas.

For local development, `http://localhost:4173` is already allowed.

### 3. Apply schema + seed

```bash
npm run d1:migrate
npm run d1:seed
```

If you already applied an older schema version, reset first:

```bash
npm run d1:reset
npm run d1:migrate
npm run d1:seed
```

Apply directly to Cloudflare remote D1:

```bash
npm run d1:migrate:remote
npm run d1:seed:remote
```

### 4. Run locally

```bash
npm run dev
```

### 5. Deploy

```bash
npm run deploy
```

## Automatic Deploy (GitHub Actions -> Cloudflare)

This repository includes an automatic deploy workflow:

- file: `.github/workflows/deploy-cloudflare.yml`
- trigger: push to `main` (and manual dispatch)
- deploys:
  1. Worker API (`backend/`)
  2. D1 schema migration (`backend/sql/schema.sql`)
  3. Frontend static files to Cloudflare Pages (`frontend/`)

### Required GitHub repository secrets

- `CLOUDFLARE_API_TOKEN`
  - token with permissions for Workers, D1, and Pages deploy
- `CLOUDFLARE_ACCOUNT_ID`
  - your Cloudflare account ID
- `CLOUDFLARE_PAGES_PROJECT`
  - Pages project name (example: `cyberlingo`)
- `APP_ORIGIN` (recommended)
  - frontend public origin used by cookie CORS checks
  - example: `https://cyberlingo.pages.dev`

### Notes

- Workflow deploys D1 schema only (`schema.sql`). It does not run `seed.sql` in production.
- If you need to seed production data, run `npm run d1:seed:remote` manually (with care).

## API Endpoints

- Auth:
  - `POST /api/auth/signup`
  - `POST /api/auth/login`
  - `POST /api/auth/logout`
  - `GET /api/auth/me`
  - `PATCH /api/auth/me`
- Stats / Ranking:
  - `PATCH /api/stats/me`
  - `GET /api/ranking`
- Content:
  - `GET /api/topics?lang=en`
  - `GET /api/levels?lang=pt`
  - `GET /api/topics/:topicId/lessons?lang=es`
