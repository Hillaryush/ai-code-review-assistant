# Architecture

## Frontend Architecture
Next.js 14 App Router with route groups:
- `(auth)` — public pages (login, register)
- `(dashboard)` — protected pages (projects, reviews, chat, settings)

State management via Zustand. API calls abstracted into `src/services/`. Custom hooks in `src/hooks/`.

## Backend Architecture
NestJS modular architecture. Each domain (auth, users, projects, files, reviews, ai, chat) is a self-contained module with its own controller, service, and DTOs.

### Request Flow
```
Client → Next.js → NestJS API → Service → TypeORM → PostgreSQL
                                      ↓
                               AI Provider (OpenAI / LM Studio / Ollama)
```

## Database Design

| Table | Purpose |
|---|---|
| `users` | Registered accounts |
| `projects` | User-owned projects |
| `files` | Uploaded source files linked to a project |
| `reviews` | AI review results linked to files/projects |
| `ai_providers` | Per-user AI provider configurations |
| `chat_sessions` | Chat threads scoped to a project |
| `messages` | Individual messages in a chat session |

## AI Integration Flow
1. User selects files and a review template
2. Backend loads file contents from disk
3. A prompt is assembled using the selected template
4. Request is sent to the configured AI provider (OpenAI-compatible endpoint)
5. Streaming response is parsed and saved as a `Review` entity
6. Frontend displays structured output (summary, issues, recommendations, severity)
