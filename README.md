# InterviewPrep AI

InterviewPrep AI is a hackathon-ready full-stack app for generating company-specific interview preparation reports.

## Stack

- React + Vite + Tailwind
- FastAPI
- CrewAI
- SQLite
- Railway Docker deployment

## Features

- JWT login and registration
- Protected dashboard
- Company, role, and experience input
- Report generation workflow
- Report history and detail pages
- CrewAI workflow: Research -> DSA -> Mock Interview -> Report
- Safe fallback report generation when `OPENAI_API_KEY` is not configured

## Project Structure

```text
interviewprep-ai/
  backend/
    app/
      api/routes/
      core/
      crew/
      models/
      schemas/
      services/
      db/
    requirements.txt
    Procfile
  frontend/
    src/
      api/
      components/layout/
      context/
      hooks/
      pages/
      routes/
      utils/
    package.json
  Dockerfile
  railway.json
  .env.example
```

## Local Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp ../.env.example .env
uvicorn app.main:app --reload --port 8000
```

On Windows PowerShell:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item ..\.env.example .env
uvicorn app.main:app --reload --port 8000
```

## Local Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## Railway Deployment

1. Push this folder to a GitHub repository.
2. Create a new Railway project.
3. Select the repository.
4. Railway will detect `railway.json` and build with the root `Dockerfile`.
5. Add environment variables:

```text
JWT_SECRET_KEY=your-long-random-secret
DATABASE_URL=sqlite:///./app/db/interviewprep.db
OPENAI_API_KEY=your-openai-api-key
SERPER_API_KEY=your-serper-api-key
BACKEND_CORS_ORIGINS=https://your-railway-domain.up.railway.app
```

`OPENAI_API_KEY` and `SERPER_API_KEY` are required for real CrewAI + Serper execution. Without them, the app still runs and returns a local fallback report for demos.

## API

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/reports`
- `GET /api/reports`
- `GET /api/reports/{report_id}`
- `DELETE /api/reports/{report_id}`

## Database Schema

```text
users
  id INTEGER PRIMARY KEY
  email TEXT UNIQUE NOT NULL
  hashed_password TEXT NOT NULL
  created_at DATETIME NOT NULL

reports
  id INTEGER PRIMARY KEY
  user_id INTEGER NOT NULL
  company TEXT NOT NULL
  role TEXT NOT NULL
  experience TEXT NOT NULL
  research_output TEXT
  dsa_output TEXT
  mock_interview_output TEXT
  final_report TEXT
  status TEXT NOT NULL
  error_message TEXT
  created_at DATETIME NOT NULL
  updated_at DATETIME NOT NULL
```
