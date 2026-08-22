# Dayflow HRMS Backend

A modular FastAPI + PostgreSQL human-resource management API for the Dayflow React/Vite frontend.

## Stack
Python 3.12+, FastAPI, SQLAlchemy 2, PostgreSQL/ psycopg, Pydantic 2, JWT, bcrypt, Alembic, Uvicorn, CORS.

## Setup
From `backend/` in a VS Code terminal:

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
```

Set `DATABASE_URL` to PostgreSQL, plus a long `SECRET_KEY`. `sqlite:///./dayflow.db` is a convenient local default; production should use PostgreSQL. Configure SMTP variables for a real email provider.

## Database and seed

```powershell
alembic upgrade head
$env:SEED_ADMIN_PASSWORD = "use-a-local-secret"
$env:SEED_EMPLOYEE_PASSWORD = "use-another-local-secret"
python seed.py
```

Seed creates `admin@dayflow.com` and three employee accounts. Passwords are supplied through environment variables and are never stored in source.

## Run

```powershell
uvicorn app.main:app --reload
```

Swagger: http://127.0.0.1:8000/docs  
ReDoc: http://127.0.0.1:8000/redoc  
Health: http://127.0.0.1:8000/health

## API areas

All API routes use `/api/v1`: authentication, employees, attendance, leave management, payroll, documents, notifications, dashboards, reports, and admin health. Employee routes use the bearer token to scope private data; HR routes require the `hr` role. Registration accounts are unverified until `/auth/verify-email` is called with a signed token. Integrate SMTP delivery in `services/auth_service.py` when a provider is selected.

## Test

```powershell
pytest -q
```

## Frontend integration

Use the returned bearer token in `Authorization: Bearer <token>`. Set `FRONTEND_URL` to the React/Vite origin. All response models are JSON serializable and Swagger exposes the request/response contracts.

## Structure

`app/core` owns configuration, database, security, and dependencies; `app/models` owns SQLAlchemy entities; `app/schemas` owns Pydantic contracts; `app/api/routes` owns thin HTTP handlers; `app/services` owns reusable business helpers; `alembic` owns migrations; `tests` owns API coverage.
