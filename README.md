# Personal Finance Tracker (Django + React)

Backend: Django REST Framework with JWT optional auth and OpenAI-powered budget advice. Frontend: React + Vite with Chart.js visualizations.

## Backend (Django)
- Location: `backend/finance_tracker`
- Stack: Django, DRF, SimpleJWT, OpenAI SDK
- Key apps: `expenses` (Category, Transaction, analytics, AI advice)

### Setup
```bash
# from backend/finance_tracker
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Docker (backend only or full stack)
```bash
# from repo root
docker compose up --build
```
Backend on http://localhost:8000, frontend on http://localhost:5173.

### Deploy with Docker Compose (production-ish)
1) Create `backend/finance_tracker/.env` from `.env.example` with your secrets and deployed hostnames. Set `DJANGO_ALLOWED_HOSTS` to your domain or server IP and update `CORS_ALLOWED_ORIGINS` / `CSRF_TRUSTED_ORIGINS` to the frontend URL.
2) Build and start in the background:
```bash
docker compose up -d --build
```
3) Access the app at `http://<your-server>:5173` (frontend). `/api` is reverse-proxied to the backend container.
4) Collect static is run inside the backend container at start; static files are stored in the named volume `backend-static`.
5) For persistence beyond the container lifecycle, switch to a managed database (e.g., Postgres) or mount a host volume for SQLite.

### API Highlights
- Auth (JWT optional): `/api/auth/token/`, `/api/auth/token/refresh/`
- Categories: `GET/POST /api/categories/`
- Transactions: `GET/POST /api/transactions/`, `GET/PATCH/DELETE /api/transactions/<id>/`
- Analytics: `/api/analytics/monthly-expenses/`, `/api/analytics/category-spending/`, `/api/analytics/income-vs-expense/`
- AI Advice: `POST /api/ai-budget-advice/` (requires `OPENAI_API_KEY` env)

### Env Vars
- `DJANGO_SECRET_KEY` (recommended for prod)
- `DJANGO_ALLOWED_HOSTS` (comma separated)
- `OPENAI_API_KEY` (for AI endpoint)
- `CORS_ALLOWED_ORIGINS` / `CSRF_TRUSTED_ORIGINS` (comma separated, e.g., https://example.com)

## Frontend (React + Vite)
- Location: `frontend`
- Stack: React 18, Axios, Chart.js via `react-chartjs-2`

### Setup
```bash
# from frontend
npm install
npm run dev
```
Vite dev server proxies `/api` to `http://localhost:8000`.

## Design Notes
- Transactions are user-scoped; permissions default to authenticated users.
- SimpleJWT included for stateless clients; session auth also enabled for quick testing.
- Analytics endpoints use DB aggregations for efficiency.
- AI advice endpoint summarizes month-to-date expenses by category and prompts GPT with a concise system message.
- Frontend keeps API client isolated (`src/api/client.js`) and uses simple tabbed navigation with Chart.js components for clarity.
