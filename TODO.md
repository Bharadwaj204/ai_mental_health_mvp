# TODO List for AI Mental Health MVP

## 1. Git Setup
- [ ] Initialize Git repository
- [ ] Create and switch to branch `feature/mvp`

## 2. Backend Development
- [ ] Set up Express server with TypeScript
- [ ] Implement routes: `/chat`, `/analyze`, `/search`, `/voice`, `/health`
- [ ] Create `services/openai.ts` for chat, classifyMood, embed, whisper
- [ ] Implement `utils/crisis.ts` for detectCrisis and regionContacts
- [ ] Set up `rag/` with memory and Pinecone adapters
- [ ] Configure Prisma schema, migration, and seed with 5 resources
- [ ] Implement `utils/crypto.ts` for AES-GCM encryption
- [ ] Add rate limiting and validation
- [ ] Write unit tests for crisis detection, mood classification, and /chat flow (mock OpenAI)

## 3. Frontend Development
- [ ] Set up React (Vite + Tailwind) project
- [ ] Create pages: Home (Chat + Emergency), Dashboard (mood history), Emergency
- [ ] Build components: Chat, VoiceRecorder, MoodTracker, EmergencyButton
- [ ] Implement API client with `VITE_API_URL`
- [ ] Ensure mobile-friendly UI with disclaimers

## 4. Infrastructure
- [ ] Create Dockerfiles for backend and frontend
- [ ] Set up docker-compose with Postgres, backend, frontend

## 5. Tests & CI
- [ ] Configure ESLint + TypeScript strict
- [ ] Implement unit tests for crisis detection, memory vector store, /chat flow
- [ ] Set up GitHub Actions CI for lint, build, and test

## 6. Documentation
- [ ] Write README with Quickstart, env vars, endpoints, disclaimers
- [ ] Create `.env.example` with required variables
- [ ] Add DEMO.md for running instructions

## 7. Deployment
- [ ] Create `deploy/` folder with Vercel and Render configs
- [ ] Add example GitHub Actions deploy workflow (commented)

## 8. Security
- [ ] Implement logging with sensitive redaction
- [ ] Add CORS and rate limiting

## 9. Final Checks
- [ ] Ensure `docker-compose up` runs backend + frontend
- [ ] Verify tests pass with coverage ≥60%
- [ ] Create build-checklist.md
- [ ] Push branch and open PR against `main` with summary, instructions, etc.
- [ ] Generate `ai_mental_health_mvp.zip` containing the full repo
