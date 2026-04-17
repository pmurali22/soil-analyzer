# Soil Deployment Guide

## Project layout

- `backend`: FastAPI API, SQLite database, trained models, PDF generation
- `frontend`: Vite/React client
- `docker-compose.yml`: production-style local deployment

## Local development

### Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The Vite dev server proxies `/api` to `http://localhost:8000`.

## Docker deployment

```bash
docker compose up --build -d
```

This exposes:

- frontend on `http://localhost`
- backend on `http://localhost:8000`

## Required production changes

- Replace `SECRET_KEY` in `backend/.env.example` before deploying.
- Set `CORS_ORIGINS` to your real frontend domain.
- If you move away from SQLite, set `DATABASE_URL` to your production database.
