# Pull Request URL

To open the PR, run the following commands after setting up GitHub CLI and authenticating:

1. Set remote if not set: `git remote add origin https://github.com/bachi-2006/ai-mental-health-mvp.git`
2. Push the branch: `git push -u origin feature/mvp`
3. Create PR: `gh pr create --title "feat: MVP for AI-Powered Mental Health Companion" --body "Complete MVP implementation with backend, frontend, tests, infra, docs, and deployment configs." --base main --head feature/mvp`

The PR will include:
- Summary: Full-stack MVP with React frontend, Node.js backend, OpenAI integrations, crisis detection, and Docker setup.
- Local run instructions: See DEMO.md
- Env vars list: OPENAI_API_KEY, ENCRYPTION_KEY, DATABASE_URL, JWT_SECRET, PINECONE_API_KEY (optional)
- Security & privacy notes: AES-GCM encryption, no PII logging, disclaimers, rate limiting.
- TODOs/future improvements: Add JWT auth, expand resources, improve UI, add more tests.
