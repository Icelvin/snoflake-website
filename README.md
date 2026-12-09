# SNOWFLAKE — Company Website

A full-stack corporate website for Snowflake, with three divisions:
- Snowflake Tech
- Snowflake Football
- Snowflake Music (label: Snowflake Records)

Leadership and artist information is based on the details supplied by the company.

## Stack
- React + Vite
- Django + Django REST Framework
- PostgreSQL
- Render deployment configuration (`render.yaml`)

## Run locally

### PostgreSQL
Create a PostgreSQL database and user (adjust credentials as needed):

```sql
CREATE DATABASE snowflake_db;
CREATE USER snowflake_user WITH PASSWORD 'ChangeThisPassword123!';
GRANT ALL PRIVILEGES ON DATABASE snowflake_db TO snowflake_user;
```

For PostgreSQL 15+, connect to `snowflake_db` and run:
```sql
GRANT ALL ON SCHEMA public TO snowflake_user;
```

### Backend — VS Code terminal 1 (PowerShell)
```powershell
cd backend
py -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
```
Edit `backend/.env` with your database credentials, then:
```powershell
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```
API: `http://127.0.0.1:8000/api/`
Admin: `http://127.0.0.1:8000/admin/`

### Frontend — VS Code terminal 2
```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```
Open `http://localhost:5173`.

## Deploy on Render

1. Push this project to a GitHub repository.
2. In Render, choose **New > Blueprint**, connect the repository and select this `render.yaml`.
3. Render provisions a PostgreSQL database, Django web service and static frontend.
4. After deployment, set `CORS_ALLOWED_ORIGINS` on the backend to your deployed frontend URL if needed.
5. Update `VITE_API_BASE` in the frontend build environment to your deployed backend URL plus `/api` (for example `https://snowflake-api.onrender.com/api`). Trigger a new frontend deploy after changing it.

The blueprint uses Render's managed PostgreSQL database and environment variables. Review the generated service URLs and environment settings in the Render dashboard.

## Important
- The supplied leadership titles and names are displayed as provided; verify spelling and official titles before publishing.
- "Personal Assistant" is rendered as the supplied role for Valentine Mutugi.
- Artist list for Water Benders: 2K, Duan.3, 9inety9ine and Kamando.
- No biographies, phone numbers, addresses, client logos, achievements or social handles have been invented.
- The contact form saves enquiries in PostgreSQL. Email notifications are not configured.
- This is a starter implementation. Set secure production secrets and review deployment settings before going live.
