# AI-Powered Code Review Assistant

An AI-powered full-stack application for reviewing source code using configurable AI providers.

#Live Link 
https://ai-code-review-assistant-iota.vercel.app/login

## Tech Stack
- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Backend**: NestJS, TypeScript
- **Database**: PostgreSQL + TypeORM
- **Auth**: JWT (access + refresh tokens)

## Setup Instructions

### Prerequisites
- Node.js 20+
- PostgreSQL 15+
- An OpenAI-compatible API key (or local LM Studio / Ollama)

### 1. Clone & Install

```bash
git clone <repo-url>
cd ai-code-review-assistant

# Backend
cd backend && npm install

# Frontend
cd ../frontend && npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env` in both `frontend/` and `backend/` and fill in the values.

### 3. Database Setup

```bash
cd backend
npm run migration:run
```

### 4. Run

```bash
# Terminal 1 – Backend
cd backend && npm run start:dev

# Terminal 2 – Frontend
cd frontend && npm run dev
```

Visit `http://localhost:3000`

## Features
- JWT Authentication (register / login / logout)
- Project management (create, view, delete)
- ZIP upload & drag-and-drop file upload
- Code explorer with syntax highlighting
- AI code review (single file, multi-file, full project)
- Three review templates: Security, Performance, Code Quality
- Review history with search
- AI chat with uploaded code as context
- Configurable AI providers (OpenAI, LM Studio, Ollama, OpenRouter)

## Environment Variables

### Backend (`backend/.env`)
| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret for signing access tokens |
| `JWT_REFRESH_SECRET` | Secret for signing refresh tokens |
| `PORT` | Server port (default: 3001) |
| `UPLOAD_DIR` | Local path for file uploads |

### Frontend (`frontend/.env.local`)
| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Backend API base URL |
| `NEXTAUTH_SECRET` | NextAuth secret |
| `NEXTAUTH_URL` | App base URL |

## Architecture Overview
See [ARCHITECTURE.md](./ARCHITECTURE.md)
